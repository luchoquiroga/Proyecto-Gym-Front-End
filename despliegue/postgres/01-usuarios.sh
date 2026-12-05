#!/bin/sh
# La imagen oficial de Postgres corre esto UNA vez, cuando el volumen está vacío.
# Crea los dos usuarios que espera el backend (specs/DESPLIEGUE.md §1 del repo api):
#   gimnasio_owner   -> dueño del esquema; solo lo usa Flyway para migrar.
#   gimnasio_runtime -> el de la app; los permisos se los da la migración V10.
# Ninguno es superusuario: el superusuario `postgres` no sale de este contenedor.
set -eu

psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB" \
  -v db="$POSTGRES_DB" -v owner_pw="$OWNER_PASSWORD" -v runtime_pw="$RUNTIME_PASSWORD" <<'SQL'
CREATE ROLE gimnasio_owner LOGIN PASSWORD :'owner_pw';
CREATE ROLE gimnasio_runtime LOGIN PASSWORD :'runtime_pw' BYPASSRLS NOINHERIT;
ALTER DATABASE :"db" OWNER TO gimnasio_owner;
ALTER SCHEMA public OWNER TO gimnasio_owner;
SQL
