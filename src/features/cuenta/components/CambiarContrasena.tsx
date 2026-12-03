import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, Loader2 } from 'lucide-react';
import { Modal } from '../../../components/ui/Modal';
import { CampoTexto } from '../../../components/ui/CampoTexto';
import { aplicarErroresDelServidor } from '../../../lib/erroresFormulario';
import { logoutDeTodo } from '../../../auth/api';
import { avisarCierreDeSesion } from '../../../auth/sincronizacion';
import { useSesion } from '../../../auth/sesion';
import { RUTAS_LOGIN } from '../../../auth/rutas';
import type { TipoPortal } from '../../../auth/types';
import { useCambiarContrasena } from '../hooks';
import { cambioContrasenaSchema, type CambioContrasenaFormulario } from '../schemas';

/** Los que viajan al backend. `repetirContrasena` es solo del front. */
const CAMPOS = ['contrasenaActual', 'nuevaContrasena'] as const;

/** Lo que le deja al login para que no parezca que la sesión se cayó sola. */
export interface AvisoDeLogin {
  aviso: string;
  /** Prefill del login de staff (se entra con nombre de usuario). */
  nombre?: string;
  /** Prefill del login de socio (se entra con email). */
  email?: string;
}

/**
 * Cambiar la propia contraseña. Staff (ADMIN y GERENCIA) o socio, según `portal`:
 * cambia el endpoint, el login al que vuelve y qué se le precarga.
 *
 * Al cambiarla, el backend corta todas las sesiones de la cuenta en el acto: el
 * access token actual ya no sirve y el refresh tampoco (backend V12 para staff, V13 para socios). En vez
 * de esperar a que el próximo request dé 401 y el interceptor te saque con un
 * aviso genérico, se cierra la sesión acá y se manda al login con un aviso claro.
 */
export const CambiarContrasena = ({
  onCerrar,
  portal = 'staff',
}: {
  onCerrar: () => void;
  portal?: TipoPortal;
}) => {
  const [mensajeServidor, setMensajeServidor] = useState<string | null>(null);
  const principal = useSesion((s) => s.principal);
  const cerrarSesion = useSesion((s) => s.cerrarSesion);
  const navigate = useNavigate();
  const cambio = useCambiarContrasena(portal);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<CambioContrasenaFormulario>({
    resolver: zodResolver(cambioContrasenaSchema),
    defaultValues: { contrasenaActual: '', nuevaContrasena: '', repetirContrasena: '' },
  });

  const guardar = handleSubmit(async ({ contrasenaActual, nuevaContrasena }) => {
    setMensajeServidor(null);
    let respuesta: Awaited<ReturnType<typeof cambio.mutateAsync>>;
    try {
      respuesta = await cambio.mutateAsync({ contrasenaActual, nuevaContrasena });
    } catch (error) {
      // "La contraseña actual no es correcta" y "tiene que ser distinta" son
      // 400 solo con `mensaje`: van arriba, tal cual.
      setMensajeServidor(aplicarErroresDelServidor(error, setError, CAMPOS));
      return;
    }

    // El cambio ya revocó todas las sesiones de la cuenta en el servidor: la
    // cookie que queda no sirve para nada, así que si este logout falla no hay
    // sesión viva que proteger. Es para borrarla, y la de socio si hubiera.
    await logoutDeTodo().catch(() => undefined);
    const estado: AvisoDeLogin = {
      aviso: 'Tu contraseña se cambió y se cerraron todas tus sesiones. Ingresá con la nueva.',
      // El socio entra con email: lo trae la respuesta, el principal no lo guarda.
      ...(portal === 'socio'
        ? { email: 'email' in respuesta ? (respuesta.email ?? '') : '' }
        : { nombre: principal?.nombre ?? '' }),
    };
    // Primero navegar y después cerrar la sesión: si fuera al revés, el guard
    // de la ruta mandaría al login sin el aviso.
    navigate(RUTAS_LOGIN[portal], { replace: true, state: estado });
    cerrarSesion();
    avisarCierreDeSesion();
  });

  return (
    <Modal
      onCerrar={onCerrar}
      bloqueado={cambio.isPending}
      titulo="Cambiar contraseña"
      descripcion="Al cambiarla se cierran todas tus sesiones, incluida esta."
    >
      <form onSubmit={guardar} className="space-y-5" noValidate>
        {mensajeServidor && (
          <div className="p-4 rounded-xl bg-gym-red-900/20 border border-gym-red-600/40 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-gym-red-500 shrink-0 mt-0.5" />
            <p className="text-sm text-gym-red-400 leading-snug">{mensajeServidor}</p>
          </div>
        )}

        <CampoTexto
          etiqueta="Contraseña actual"
          type="password"
          autoComplete="current-password"
          autoFocus
          disabled={cambio.isPending}
          error={errors.contrasenaActual?.message}
          {...register('contrasenaActual')}
        />
        <CampoTexto
          etiqueta="Nueva contraseña"
          type="password"
          autoComplete="new-password"
          disabled={cambio.isPending}
          error={errors.nuevaContrasena?.message}
          ayuda="Al menos 8 caracteres."
          {...register('nuevaContrasena')}
        />
        <CampoTexto
          etiqueta="Repetí la nueva contraseña"
          type="password"
          autoComplete="new-password"
          disabled={cambio.isPending}
          error={errors.repetirContrasena?.message}
          {...register('repetirContrasena')}
        />

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onCerrar}
            disabled={cambio.isPending}
            className="px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-gym-dark hover:bg-gym-hover text-gym-muted hover:text-white border border-gym-border transition-colors disabled:opacity-40"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={cambio.isPending}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-gym-red-600 hover:bg-gym-red-500 text-white shadow-red-glow transition-colors disabled:opacity-50"
          >
            {cambio.isPending && <Loader2 className="w-4 h-4 animate-spin" />}
            Cambiar y cerrar sesión
          </button>
        </div>
      </form>
    </Modal>
  );
};
