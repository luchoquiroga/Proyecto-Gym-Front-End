import { describe, expect, it } from 'vitest';
import { cabeEnBcrypt } from './contrasena';

describe('cabeEnBcrypt (límite de 72 bytes UTF-8)', () => {
  it('acepta 72 caracteres ASCII y rechaza 73', () => {
    expect(cabeEnBcrypt('a'.repeat(72))).toBe(true);
    expect(cabeEnBcrypt('a'.repeat(73))).toBe(false);
  });

  it('cuenta la ñ como 2 bytes: 36 entran, 37 no', () => {
    expect(cabeEnBcrypt('ñ'.repeat(36))).toBe(true);
    expect(cabeEnBcrypt('ñ'.repeat(37))).toBe(false);
  });
});
