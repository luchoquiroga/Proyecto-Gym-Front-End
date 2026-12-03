// @vitest-environment node
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { setupServer } from 'msw/node';
import { http, HttpResponse } from 'msw';
import { resetearAccesoSocio } from './api';
import { BASE_URL } from '../../api/config';

const servidor = setupServer();

beforeAll(() => servidor.listen({ onUnhandledRequest: 'error' }));
afterEach(() => servidor.resetHandlers());
afterAll(() => servidor.close());

describe('resetearAccesoSocio', () => {
  it('hace POST a /resetear-acceso del socio y devuelve el código nuevo', async () => {
    let cuerpo: string | null = 'sin llamar';
    servidor.use(
      http.post(`${BASE_URL}/api/v1/clientes/7/resetear-acceso`, async ({ request }) => {
        cuerpo = await request.text();
        return HttpResponse.json({
          id: 7,
          nombre: 'Ana',
          apellido: 'Pérez',
          telefono: null,
          documento: '123',
          estado: 'ACTIVO',
          codigoActivacion: 'ABC123',
        });
      }),
    );

    const respuesta = await resetearAccesoSocio(7);

    expect(respuesta.codigoActivacion).toBe('ABC123');
    expect(cuerpo).toBe(''); // sin body
  });
});
