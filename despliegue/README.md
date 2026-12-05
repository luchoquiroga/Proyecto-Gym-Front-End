# Prueba de despliegue: varios gimnasios en una VPS

Caddy (HTTPS, la web y `/api`) delante de un backend y un Postgres **por gimnasio**,
todos los backends desde la misma imagen.
Por qué un Postgres por gym y no uno compartido: la V10 del backend usa el usuario
`gimnasio_runtime` con nombre fijo, y en Postgres los usuarios son de todo el servidor.

## Pasos (en la VM o la VPS, con Docker instalado)

Se asume esta estructura; si no, poné `RUTA_API=<ruta al repo api>` en un `.env` acá.

```
~/gym/front   (este repo)
~/gym/api     (el backend, con su Dockerfile)
```

```sh
cd ~/gym/front/despliegue
./generar-env.sh gym-a https://gym-a.localhost:8443   # anotá la contraseña del admin que imprime
./generar-env.sh gym-b https://gym-b.localhost:8443
docker compose up -d --build
docker compose ps                            # los 5 tienen que quedar arriba, los Postgres "healthy"
docker compose logs -f backend-gym-a         # Flyway V1..V13 y "Started"
```

En la VM, desde Windows: `https://gym-a.localhost:8443` y `https://gym-b.localhost:8443`
(VirtualBox reenvía 8443 → 443). El origen de `generar-env.sh` tiene que llevar ese
puerto: sin él, el backend rechaza el login del navegador con 403 por CORS.

**Si cambiás el `Caddyfile`, recreá Caddy:** `docker compose up -d --force-recreate caddy`.
El archivo está montado suelto, y después de un `git pull` el contenedor sigue viendo
el viejo hasta que se recrea.

## Probado en la VM (2026-12-05)

- [x] Los dos backends arrancan y migran V1..V13 contra su propio Postgres (~70 s).
- [x] Token de gym-a en gym-b → 401; contraseña de gym-a en gym-b → 401.
- [x] Por el navegador: web por HTTPS, login sin CORS, recargar mantiene la sesión
      (`/refresh` → 200 con la cookie), sin errores de CSP. Los dos gyms a la vez.
- [x] RAM en reposo: ~320 MB por gym. Disco: 5,8 GB de 30.
- [x] `backup.sh` + `probar-restauracion.sh gym-a`: el backup cifrado se restaura en
      una base aparte y las filas coinciden con la real.

## Backups

```sh
openssl rand -base64 32 > ~/.backup-clave && chmod 600 ~/.backup-clave   # una vez
./backup.sh                       # todos los gyms, a ~/backups/<gym>/diario|mensual
./probar-restauracion.sh gym-a    # restaura el último en una base aparte y compara
(crontab -l 2>/dev/null; echo "0 3 * * * $HOME/gym/front/despliegue/backup.sh >> $HOME/backups/backup.log 2>&1") | crontab -
```

**En la VPS, la clave también va a un gestor de contraseñas**: sin ella los backups
no se abren. Y los backups tienen que salir de la VPS (rclone a Drive): hoy quedan en
el mismo disco que la base.

Restaurar de verdad (perder lo cargado después del backup), con el backend parado:

```sh
docker compose stop backend-gym-a
gpg --batch --pinentry-mode loopback --passphrase-file ~/.backup-clave -d <archivo.gpg> \
  | docker compose exec -T postgres-gym-a pg_restore -U postgres -d gimnasio --clean --if-exists
docker compose start backend-gym-a
```

## Pendiente

`alta-gym.sh`, copia de backups fuera de la VPS, nombre y logo por gimnasio
(hoy todos dicen "Athletics").
