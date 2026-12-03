import { useState } from 'react';
import { AlertCircle, Loader2 } from 'lucide-react';
import { Modal } from '../../../components/ui/Modal';
import { mensajeDeError } from '../../../lib/errores';
import { useResetearAccesoSocio } from '../hooks';
import type { Socio, SocioAltaResponse } from '../types';

interface ConfirmarResetAccesoProps {
  socio: Socio;
  onCerrar: () => void;
  /** Recibe el código nuevo, que viaja una sola vez: quien lo llama tiene que mostrarlo. */
  onReseteado: (respuesta: SocioAltaResponse) => void;
}

/**
 * Resetear el acceso al portal de un socio. Es una acción que corta sesiones
 * ajenas, así que no se dispara con un clic: se explica qué pasa y se confirma.
 */
export const ConfirmarResetAcceso = ({ socio, onCerrar, onReseteado }: ConfirmarResetAccesoProps) => {
  const [mensajeServidor, setMensajeServidor] = useState<string | null>(null);
  const reseteo = useResetearAccesoSocio();

  const confirmar = async () => {
    setMensajeServidor(null);
    try {
      onReseteado(await reseteo.mutateAsync(socio.id));
    } catch (error) {
      setMensajeServidor(mensajeDeError(error));
    }
  };

  return (
    <Modal
      onCerrar={onCerrar}
      bloqueado={reseteo.isPending}
      titulo="Resetear acceso"
      descripcion={`${socio.nombre} ${socio.apellido} — documento ${socio.documento}`}
    >
      <div className="space-y-5">
        {mensajeServidor && (
          <div className="p-4 rounded-xl bg-gym-red-900/20 border border-gym-red-600/40 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-gym-red-500 shrink-0 mt-0.5" />
            <p className="text-sm text-gym-red-400 leading-snug">{mensajeServidor}</p>
          </div>
        )}

        <div className="text-sm text-gym-muted leading-relaxed space-y-3">
          <p>Al confirmar:</p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              El socio <strong className="text-white">pierde su contraseña</strong>.
            </li>
            <li>
              Se <strong className="text-white">cierran sus sesiones</strong> en todos los
              dispositivos.
            </li>
            <li>
              Se genera un <strong className="text-white">código de activación nuevo</strong> para
              que vuelva a registrarse en el portal.
            </li>
          </ul>
          <p>
            Sirve también si el socio se equivocó de email al registrarse: al volver a registrarse
            elige el email de nuevo. Su ficha y sus pagos no cambian.
          </p>
        </div>

        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCerrar}
            disabled={reseteo.isPending}
            className="px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-gym-dark hover:bg-gym-hover text-gym-muted hover:text-white border border-gym-border transition-colors disabled:opacity-40"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={confirmar}
            disabled={reseteo.isPending}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-gym-red-600 hover:bg-gym-red-500 text-white shadow-red-glow transition-colors disabled:opacity-50"
          >
            {reseteo.isPending && <Loader2 className="w-4 h-4 animate-spin" />}
            Resetear acceso
          </button>
        </div>
      </div>
    </Modal>
  );
};
