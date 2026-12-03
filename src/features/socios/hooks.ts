import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { TAMANIO_PAGINA } from '../../types/api';
import {
  actualizarSocio,
  buscarSocios,
  crearSocio,
  darDeBajaSocio,
  listarSocios,
  obtenerSocio,
  resetearAccesoSocio,
} from './api';
import type { EstadoSocio, SocioRequest } from './types';

/**
 * Claves de cache: recurso → parámetros. Invalidar `['socios']` alcanza para
 * todas (listado, búsqueda y ficha), que es lo que hay que hacer después de
 * cobrar o de dar de baja.
 */

export const useSocios = (
  pagina: number,
  tamanio = TAMANIO_PAGINA,
  sort?: readonly string[],
  estado?: EstadoSocio,
) =>
  useQuery({
    queryKey: ['socios', { page: pagina, size: tamanio, sort, estado }],
    queryFn: () => listarSocios({ page: pagina, size: tamanio, sort, estado }),
  });

export const useBuscarSocios = (nombre: string) => {
  const termino = nombre.trim();
  return useQuery({
    queryKey: ['socios', 'buscar', termino],
    queryFn: () => buscarSocios(termino),
    enabled: termino.length > 0,
  });
};

export const useSocio = (id: number | null) =>
  useQuery({
    queryKey: ['socios', id],
    queryFn: () => obtenerSocio(id as number),
    enabled: id !== null,
  });

/**
 * Mutaciones.
 *
 * Las tres invalidan `['socios']` entero, no solo la página que tocaron: el
 * alta cambia el total del padrón, la edición cambia una fila que puede estar
 * en cualquier página y en la búsqueda, y la baja cambia el estado.
 *
 * El alta y la baja además invalidan `['dashboard']`, porque cambian el conteo
 * de socios por estado. La edición no: no toca el estado.
 */

const invalidarSociosYDashboard = (queryClient: ReturnType<typeof useQueryClient>) =>
  Promise.all([
    queryClient.invalidateQueries({ queryKey: ['socios'] }),
    queryClient.invalidateQueries({ queryKey: ['dashboard'] }),
  ]);

export const useCrearSocio = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: crearSocio,
    onSuccess: () => invalidarSociosYDashboard(queryClient),
  });
};

export const useActualizarSocio = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, datos }: { id: number; datos: SocioRequest }) => actualizarSocio(id, datos),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['socios'] }),
  });
};

export const useDarDeBajaSocio = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: darDeBajaSocio,
    onSuccess: () => invalidarSociosYDashboard(queryClient),
  });
};

/** Invalida ['socios'] por convención: el reseteo no cambia filas del listado, pero así no queda nada viejo en cache. */
export const useResetearAccesoSocio = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: resetearAccesoSocio,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['socios'] }),
  });
};
