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

## Pendiente

Backups con cron (y probar restaurar), `alta-gym.sh`, nombre y logo por gimnasio
(hoy todos dicen "Athletics").
