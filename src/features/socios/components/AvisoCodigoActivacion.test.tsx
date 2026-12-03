import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { AvisoCodigoActivacion } from './AvisoCodigoActivacion';
import type { SocioAltaResponse } from '../types';

const respuesta: SocioAltaResponse = {
  id: 7,
  nombre: 'Ana',
  apellido: 'Pérez',
  telefono: null,
  documento: '123',
  estado: 'ACTIVO',
  codigoActivacion: 'ABC123',
};

describe('AvisoCodigoActivacion', () => {
  it('por defecto es el aviso del alta: título y nota de socio inactivo', () => {
    render(<AvisoCodigoActivacion alta={respuesta} onCerrar={() => {}} />);

    expect(screen.getByText('Socio registrado')).toBeInTheDocument();
    expect(screen.getByText(/hasta su primer pago/)).toBeInTheDocument();
  });

  it('en el reseteo muestra el título propio, el código y no dice que queda inactivo', () => {
    render(
      <AvisoCodigoActivacion
        alta={respuesta}
        titulo="Acceso reseteado"
        mostrarEstadoInicial={false}
        onCerrar={() => {}}
      />,
    );

    expect(screen.getByText('Acceso reseteado')).toBeInTheDocument();
    expect(screen.getByText('ABC123')).toBeInTheDocument();
    expect(screen.queryByText(/hasta su primer pago/)).not.toBeInTheDocument();
  });
});
