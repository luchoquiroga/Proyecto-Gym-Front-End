# Caddy con la web ya compilada adentro. Se construye desde la raíz del repo:
#   docker compose build caddy   (el compose ya pasa el contexto)
# Mismas versiones que en desarrollo: Node 24 y pnpm 11.
FROM node:24-alpine AS build
WORKDIR /app
RUN npm install -g pnpm@11
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
# Sin VITE_API_URL el build pide /api/... al mismo dominio, y Caddy lo reenvía.
RUN pnpm build

FROM caddy:2-alpine
COPY --from=build /app/dist /srv/web
