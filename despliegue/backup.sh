#!/usr/bin/env bash
# Backup diario de la base de cada gimnasio: pg_dump, verificación y cifrado.
#   ./backup.sh            (lo corre cron todos los días; ver README.md)
#
# Deja ~/backups/<gym>/diario/<gym>-AAAA-MM-DD_HHMM.dump.gpg y borra los de más de
# DIAS_DIARIO días. El del día 1 de cada mes se copia a mensual/ y se guarda un año.
# Cifrado con la clave de ~/.backup-clave: sin ella los backups no se pueden abrir,
# así que también va guardada FUERA de la VPS (gestor de contraseñas).
#
# shortcut: los backups quedan en el mismo disco que la base; si se rompe la VPS se
# pierden los dos. Falta copiarlos afuera (rclone a Drive, BITACORA "Por hacer" paso 2).
set -euo pipefail

cd "$(dirname "$0")"
DESTINO="${DESTINO:-$HOME/backups}"
CLAVE="${CLAVE:-$HOME/.backup-clave}"
DIAS_DIARIO="${DIAS_DIARIO:-7}"
DIAS_MENSUAL=365

if [ ! -s "$CLAVE" ]; then
  echo "Falta la clave de cifrado en $CLAVE (ver README.md)." >&2
  exit 1
fi

fecha=$(date +%F_%H%M)
fallos=0
umask 077

for dir in gyms/*/; do
  gym=$(basename "$dir")
  mkdir -p "$DESTINO/$gym/diario" "$DESTINO/$gym/mensual"
  tmp=$(mktemp)
  final="$DESTINO/$gym/diario/$gym-$fecha.dump.gpg"

  # -Fc: formato propio de Postgres, ya comprimido y restaurable tabla por tabla.
  if docker compose exec -T "postgres-$gym" pg_dump -U postgres -d gimnasio -Fc > "$tmp" \
     && docker compose exec -T "postgres-$gym" pg_restore --list > /dev/null < "$tmp" \
     && gpg --batch --yes --quiet --pinentry-mode loopback --passphrase-file "$CLAVE" \
            --symmetric --cipher-algo AES256 --output "$final" "$tmp"; then
    echo "$(date '+%F %T') OK    $gym $(du -h "$final" | cut -f1)"
    if [ "$(date +%d)" = "01" ]; then cp "$final" "$DESTINO/$gym/mensual/"; fi
  else
    echo "$(date '+%F %T') FALLÓ $gym" >&2
    rm -f "$final"
    fallos=$((fallos + 1))
  fi
  rm -f "$tmp"

  find "$DESTINO/$gym/diario" -name '*.dump.gpg' -mtime +"$DIAS_DIARIO" -delete
  find "$DESTINO/$gym/mensual" -name '*.dump.gpg' -mtime +"$DIAS_MENSUAL" -delete
done

# Código de salida distinto de 0 si falló alguno: lo usa el aviso de caída que falta sumar.
exit "$fallos"
