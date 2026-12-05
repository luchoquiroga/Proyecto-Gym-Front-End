# Prueba de despliegue: varios gimnasios en una VPS

Un backend y un Postgres **por gimnasio**, todos desde la misma imagen.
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
docker compose ps                            # los 4 tienen que quedar "running"/"healthy"
docker compose logs -f backend-gym-a         # Flyway V1..V13 y "Started"
```

Probar: `curl -i localhost:8081/api/...` (gym-a) y `localhost:8082` (gym-b).

## Qué tiene que pasar

- [ ] Los dos backends arrancan y migran contra su propio Postgres.
- [ ] El admin de gym-a entra en 8081 y **no** en 8082.
- [ ] Un token de gym-a usado en gym-b da **401** (cada uno tiene su `JWT_SECRET`).
- [ ] `docker stats` y `df -h`: cuánta RAM y disco usan dos gimnasios.

## Pendiente

Caddy (HTTPS y un dominio por gym) y los fronts, backups con cron, `alta-gym.sh`.
