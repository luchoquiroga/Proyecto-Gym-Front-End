/** Mínimo de caracteres de una contraseña nueva (espejo del `@Size` del backend). */
export const LARGO_MINIMO_CONTRASENA = 8;

/** BCrypt solo usa los primeros 72 BYTES: el backend rechaza una más larga. */
const MAXIMO_BYTES_CONTRASENA = 72;

export const MENSAJE_MAXIMO_BYTES =
  'La contraseña no puede superar los 72 bytes (las letras con tilde o ñ ocupan 2)';

/** Se mide en bytes UTF-8, no en caracteres: una 'ñ' o una 'á' pesan 2. */
export const cabeEnBcrypt = (contrasena: string): boolean =>
  new TextEncoder().encode(contrasena).length <= MAXIMO_BYTES_CONTRASENA;
