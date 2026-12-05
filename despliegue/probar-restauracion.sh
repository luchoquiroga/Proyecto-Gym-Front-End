#!/usr/bin/env bash
# Prueba que un backup se puede restaurar, SIN tocar la base real del gimnasio:
#   ./probar-restauracion.sh gym-a                 (el último backup diario)
#   ./probar-restauracion.sh gym-a <archivo.gpg>
# Lo restaura en una base aparte (prueba_restauracion), compara cuántas filas tiene
# cada tabla contra la base real y la borra al final.
set -euo pipefail

cd "$(dirname "$0")"
gym="${1:?Uso: $0 <gym> [archivo.dump.gpg]}"
DESTINO="${DESTINO:-$HOME/backups}"
CLAVE="${CLAVE:-$HOME/.backup-clave}"
archivo="${2:-$(ls -t "$DESTINO/$gym/diario/"*.dump.gpg 2>/dev/null | head -1)}"
[ -n "$archivo" ] && [ -f "$archivo" ] || { echo "No encontré backups de $gym." >&2; exit 1; }

pg() { docker compose exec -T "postgres-$gym" "$@"; }
contar() {
  pg psql -U postgres -d "$1" -tA -c "SELECT string_agg(t || '=' || n, ' ' ORDER BY t) FROM (
    SELECT 'usuarios' t, count(*) n FROM usuarios UNION ALL SELECT 'clientes', count(*) FROM clientes
    UNION ALL SELECT 'planes', count(*) FROM planes UNION ALL SELECT 'pagos', count(*) FROM pagos) x"
}

echo "Restaurando $archivo"
pg dropdb -U postgres --if-exists prueba_restauracion
pg createdb -U postgres -O gimnasio_owner prueba_restauracion
trap 'pg dropdb -U postgres --if-exists prueba_restauracion' EXIT

gpg --batch --quiet --pinentry-mode loopback --passphrase-file "$CLAVE" --decrypt "$archivo" \
  | pg pg_restore -U postgres -d prueba_restauracion --exit-on-error

real=$(contar gimnasio)
restaurada=$(contar prueba_restauracion)
echo "Base real:   $real"
echo "Restaurada:  $restaurada"
# Si se cargó algo después del backup, la real tiene más filas: es esperable.
[ "$real" = "$restaurada" ] && echo "OK: coinciden." || echo "Distintas: ¿hubo cambios después del backup?"
