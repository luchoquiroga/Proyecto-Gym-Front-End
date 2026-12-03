import api from '../../api/axios';
import type { UsuarioResponse } from '../../auth/types';
import type { Socio } from '../socios/types';
import type { CambioContrasenaRequest } from './types';

/**
 * Cambia la contraseña de la cuenta que está logueada. ADMIN y GERENCIA.
 *
 * La actual equivocada es un 400, no un 401: la sesión es válida, lo que está
 * mal es un dato del formulario. Por eso el interceptor no lo toma como sesión
 * vencida.
 *
 * Al cambiarla, el backend revoca TODAS las sesiones de la cuenta.
 */
export const cambiarContrasenaPropia = (datos: CambioContrasenaRequest) =>
  api.put<UsuarioResponse>('/api/v1/usuarios/cambiar-contrasena', datos).then((r) => r.data);

/**
 * Lo mismo para el socio logueado (rol CLIENTE). Mismo cuerpo, mismos 400, y
 * también revoca todas sus sesiones (access token y cookie de refresh).
 */
export const cambiarContrasenaSocio = (datos: CambioContrasenaRequest) =>
  api.put<Socio>('/api/v1/clientes/cambiar-contrasena', datos).then((r) => r.data);
