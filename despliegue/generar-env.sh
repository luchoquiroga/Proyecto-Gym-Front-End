#!/bin/sh
# Uso: ./generar-env.sh <gym> [origen-web]
#   ./generar-env.sh gym-a https://gym-a.test
# Crea gyms/<gym>/postgres.env y backend.env con contraseñas al azar.
# Cada gimnasio tiene las suyas: si dos comparten JWT_SECRET, una sesión de uno vale en el otro.
set -eu

gym="${1:?Uso: $0 <gym> [origen-web]}"
origen="${2:-http://localhost:5173}"
case "$gym" in
  *[!a-z0-9-]* | -*) echo "Nombre inválido: solo minúsculas, números y guiones." >&2; exit 1 ;;
esac

dir="$(dirname "$0")/gyms/$gym"
if [ -e "$dir" ]; then echo "Ya existe $dir: no lo piso." >&2; exit 1; fi

clave() { openssl rand -hex 24; } # 48 caracteres
owner=$(clave)
runtime=$(clave)
admin=$(clave)

umask 077 # los .env solo los lee tu usuario
mkdir -p "$dir"

cat > "$dir/postgres.env" <<EOF
POSTGRES_PASSWORD=$(clave)
POSTGRES_DB=gimnasio
OWNER_PASSWORD=$owner
RUNTIME_PASSWORD=$runtime
EOF

cat > "$dir/backend.env" <<EOF
DB_URL=jdbc:postgresql://postgres-$gym:5432/gimnasio
DB_USER=gimnasio_runtime
DB_PASSWORD=$runtime
DB_MIGRATION_USER=gimnasio_owner
DB_MIGRATION_PASSWORD=$owner
JWT_SECRET=$(clave)
ADMIN_INITIAL_PASSWORD=$admin
CORS_ALLOWED_ORIGINS=$origen
# 0 mientras se entra directo al puerto; con Caddy delante pasa a 1.
RATE_LIMIT_TRUSTED_PROXIES=0
EOF

echo "Listo: $dir"
echo "Admin inicial de $gym: admin / $admin"
echo "Anotala: solo se usa en el primer arranque, después cambiala desde la app."
