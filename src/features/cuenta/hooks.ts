import { useMutation } from '@tanstack/react-query';
import type { TipoPortal, UsuarioResponse } from '../../auth/types';
import type { Socio } from '../socios/types';
import { cambiarContrasenaPropia, cambiarContrasenaSocio } from './api';
import type { CambioContrasenaRequest } from './types';

/** No invalida nada: ningún dato en pantalla depende de la contraseña. Lo que sigue es cerrar la sesión. */
export const useCambiarContrasena = (portal: TipoPortal) =>
  useMutation<UsuarioResponse | Socio, Error, CambioContrasenaRequest>({
    mutationFn: portal === 'socio' ? cambiarContrasenaSocio : cambiarContrasenaPropia,
  });
