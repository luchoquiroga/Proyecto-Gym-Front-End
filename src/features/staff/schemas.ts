import { z } from 'zod';
import { LARGO_MINIMO_CONTRASENA, MENSAJE_MAXIMO_BYTES, cabeEnBcrypt } from '../../lib/contrasena';

/**
 * Espejo de `UsuarioRequest` y `ResetContrasenaRequest` del backend. Comodidad:
 * el que decide es el 400.
 */

const LARGO_MAXIMO_NOMBRE = 100;

const contrasenaNueva = z
  .string()
  .min(1, 'La contraseña es obligatoria')
  .min(LARGO_MINIMO_CONTRASENA, `La contraseña debe tener al menos ${LARGO_MINIMO_CONTRASENA} caracteres`)
  .refine(cabeEnBcrypt, MENSAJE_MAXIMO_BYTES);

export const cuentaSchema = z
  .object({
    nombre: z
      .string()
      .trim()
      .min(1, 'El nombre de usuario es obligatorio')
      .max(LARGO_MAXIMO_NOMBRE, `El nombre de usuario no puede superar los ${LARGO_MAXIMO_NOMBRE} caracteres`),
    rol: z.enum(['ADMIN', 'GERENCIA'], { error: 'Elegí un rol' }),
    contrasena: contrasenaNueva,
    repetirContrasena: z.string(),
  })
  .refine((datos) => datos.contrasena === datos.repetirContrasena, {
    path: ['repetirContrasena'],
    message: 'Las contraseñas no coinciden',
  });

export type CuentaFormulario = z.infer<typeof cuentaSchema>;

// El campo se llama como en el DTO (`nuevaContrasena`) para que el 400 de
// validación del backend caiga en él.
export const resetContrasenaSchema = z
  .object({ nuevaContrasena: contrasenaNueva, repetirContrasena: z.string() })
  .refine((datos) => datos.nuevaContrasena === datos.repetirContrasena, {
    path: ['repetirContrasena'],
    message: 'Las contraseñas no coinciden',
  });

export type ResetContrasenaFormulario = z.infer<typeof resetContrasenaSchema>;
