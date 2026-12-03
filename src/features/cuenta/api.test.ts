// @vitest-environment node
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { setupServer } from 'msw/node';
import { http, HttpResponse } from 'msw';
import { cambiarContrasenaPropia, cambiarContrasenaSocio } from './api';
import { BASE_URL } from '../../api/config';

const servidor = setupServer();

beforeAll(() => servidor.listen({ onUnhandledRequest: 'error' }));
afterEach(() => servidor.resetHandlers());
afterAll(() => servidor.close());

const datos = { contrasenaActual: 'vieja-1234', nuevaContrasena: 'nueva-1234' };

describe('cambio de contraseña', () => {
  it('el socio llama a PUT /clientes/cambiar-contrasena con el cuerpo del contrato', async () => {
    let cuerpo: unknown;
    servidor.use(
      http.put(`${BASE_URL}/api/v1/clientes/cambiar-contrasena`, async ({ request }) => {
        cuerpo = await request.json();
        return HttpResponse.json({ id: 7, nombre: 'Ana', apellido: 'Paz', email: 'ana@mail.com' });
      }),
    );

    const socio = await cambiarContrasenaSocio(datos);

    expect(cuerpo).toEqual(datos);
    expect(socio.email).toBe('ana@mail.com');
  });

  it('el staff sigue llamando a PUT /usuarios/cambiar-contrasena', async () => {
    let llamado = false;
    servidor.use(
      http.put(`${BASE_URL}/api/v1/usuarios/cambiar-contrasena`, () => {
        llamado = true;
        return HttpResponse.json({ id: 1, nombre: 'admin', rol: 'ADMIN', activo: true });
      }),
    );

    await cambiarContrasenaPropia(datos);

    expect(llamado).toBe(true);
  });
});
