
- **2026-11-25** — **Cerrado todo lo que estaba "en manos de otros".** El
  dueño confirmó que ya hizo: las variables de Render, el cron a `/ping`, el
  merge y deploy de los commits del backend del 23/11 (`6abc301` y
  `eb794e9`), el borrado de los datos de demo de producción y los dos
  pendientes "antes de subirlo posta". No se verificó desde acá, y cómo se
  resolvió cada uno no quedó anotado. El SQL de borrado y la descripción de la
  demo siguen en el `git log` de este archivo (commit `a75ebf7`).
# Bitácora de la web

Dónde va el trabajo del front, para retomar entre sesiones sin releer todo el
repo. **Es un índice, no una copia**: el detalle de cada tramo vive en
`TICKETS.md`, en `STACK.md` y en los mensajes de commit. Si esto y esos archivos
no coinciden, mandan ellos.

Se actualiza **al terminar cada tramo**, no al final de todo.

## Estado al 2026-09-28

- **La web está publicada en https://gimnasioathletics.vercel.app** (Vercel
  Hobby, producción desde `master`), contra el backend en Render y la base en
  **Supabase** (Neon hasta el 05/10, ver `DESPLIEGUE.md` del backend): Vercel
  solo sirve la web y le reenvía `/api/*` a Render. La sesión de **staff** ya
  se probó en la URL publicada, en Chrome de PC (26/09) y en un Android
  (23/10); falta la del socio y el iPhone. Detalle y dos pendientes del
  backend en el historial del 26/09.
- **La web está completa para el alcance definido y lista para ser el MVP.**
  El 25/09 se encontró que faltaba el ABM de planes de ADMIN (nunca había
  tenido ticket): se hizo como **W14**, probado en pantalla con ADMIN y con
  GERENCIA. W1–W13 están hechos y probados (el 24/09 el dueño recorrió la web
  entera contra el backend local; el gráfico de ingresos después de B6 lo
  confirmó el 25/09), y los pasos 0 a 7 de `STACK.md` §7 también.
- **Revisión de seguridad y casos límite hecha el 25/09**, en los dos repos. La
  vulnerabilidad del logout (la sesión quedaba viva en la PC del mostrador)
  está arreglada de las dos puntas: el front ya no manda el Bearer y el
  backend ya no depende de eso (B9). Los casos 7, 9 y 10 que habían quedado
  para después también se hicieron (quinto tramo). `pnpm test` corre **46
  tests**.
- **El backend está todo en `master` y desplegado en Render** (PRs #18, #19 y
  #20, al 26/09): B6, B7, B8.1, B9, el pool de conexiones que deja dormir a
  Neon y los arreglos de concurrencia de la anulación y la baja de ADMIN.
  **Swagger solo existe en local**: `http://localhost:8080/swagger-ui/index.html`.
- **Las tres áreas funcionan**: mostrador (GERENCIA: socios y cobrar),
  administración (ADMIN: además dashboard, pagos, planes y cuentas de staff) y
  el portal del socio (login, registro con código, días restantes).
- **El stack se achicó respecto de lo planeado**: `@tanstack/react-table` y
  `recharts` se descartaron (`STACK.md` §2.2 y §2.4); lo que hacían lo cubren
  `lib/useOrden.ts` y un SVG propio.
- **El escritorio está terminado (8.2 y 8.3)**: repo `Gym-Escritorio` (Tauri
  v2, sin commitear) apunta a la URL de producción y genera el instalador
  `Athletics_0.1.0_x64-setup.exe`, que el dueño instaló y probó el 28/09. **La mobile sigue congelada** (`ARQUITECTURA-APPS.md` §2.1,
  decisión 4): retomarla es reabrir esa decisión y resolver dónde vive la
  sesión fuera del navegador (§6 de ese documento).

## Pasos

El orden sale de `STACK.md` §7. Los dos primeros no agregan ninguna dependencia
y son los que más deuda sacan.

| Paso | Qué cierra | Estado |
|---|---|---|
| 0 | `git init` + commit de la maqueta tal cual está, y los repos creados | **hecho** (`489cdb9`) |
| 1 | **W1**: sacar los mocks de los `catch` + normalizar el error del backend | **hecho** (19/09), junto con W11 |
| 2 | Los dos principals (`STACK.md` §5) + habilitar el área de GERENCIA | **hecho** (19/09), junto con W2, W3 y W4 |
| 3 | Socios: crear / editar / inhabilitar | **hecho** (19/09) — W6, con `react-hook-form` + `zod` |
| 4 | Listados paginados y búsqueda contra el servidor | **hecho** (23/09) — sin `react-table`, con `useOrden` |
| 5 | Cobrar, y portal del socio con los días restantes | **hecho** (22/09) — W5 y W10 |
| 6 | Dashboard de ADMIN | **hecho** (23/09) — gráfico en SVG propio, sin `recharts` |
| 7 | Tests del interceptor y de los guards | **hecho** (23/09) — `pnpm test`, 31 tests |
| 8 | Shell de escritorio (repo aparte) | **en curso** — 8.0 hecho: web publicada en Vercel (26/09); 8.2 y 8.3 hechos: instalador apuntando a producción, instalado por el dueño (28/09); 8.1 probado con staff en Chrome de PC (26/09) y en Android (23/10), falta socio e iPhone |

## Abierto al 2026-09-28

**Para retomar, en este orden:**

1. **Remoto de `Gym-Escritorio`**: al 25/11 el repo
   (`Gym-Escritorio-athletics`) ya tiene commits; falta confirmar si tiene
   remoto. La firma y el auto-update quedan absorbidos por el "Por hacer" de
   abajo (PWA).
2. **Sin probar en pantalla** (de la revisión del 25/09): la pantalla de
   arranque con el backend apagado y el cobro incierto.
3. **8.1, lo que falta en la URL publicada** (lo prueba el dueño): login del
   socio (todavía no hay socios en producción: hace falta dar uno de alta y
   activar su cuenta con el código), y la sesión en un **iPhone** (login, F5,
   cerrar y reabrir Safari): es el caso por el que existe el proxy. La parte de
   staff ya se probó (historial del 26/09).

**En manos de otros — todo hecho (confirmado por el dueño el 2026-11-25):**
las variables de Render (`CORS_ALLOWED_ORIGINS` y `REFRESH_COOKIE_SAMESITE`),
el cron a `/ping`, el merge y deploy del corte inmediato de sesiones del
backend, el borrado de los datos de demo de producción, y lo pendiente "antes
de subirlo posta" (rate limit del login detrás de Vercel y el plan Hobby).
Detalle en el historial del 2026-11-25.

**Por hacer: VPS y escritorio (charlado el 2026-11-25, en espera).** Arranca
cuando el dueño consiga una VPS (una barata para probar al menos 2 meses).
Orden previsto:

1. **VPS + dominio propio.** Docker Compose con Caddy (sirve la web, HTTPS
   automático y reenvía `/api`), el backend y Postgres sin exponer a internet.
   Firewall con solo 80/443/SSH y actualizaciones de seguridad automáticas.
   Variante a decidir: dejar la base en Supabase y llevar solo front y back.
   **Reabre la decisión del proxy de Vercel**: con front y back en el mismo
   dominio, la cookie de refresh es propia sin proxy, y el rate limit ve la
   IP real. Falta saber qué lo motiva (costo, cold start, uso comercial o
   todo en un lugar).
   **La imagen del backend la arma GitHub Actions, no la VPS** (decidido el
   2026-12-05): un workflow en el repo `api` que, en cada push a `master`,
   construye la imagen con el `Dockerfile` y la sube a GHCR (`ghcr.io`). La
   VPS solo hace `docker compose pull && docker compose up -d`. Motivo:
   compilar con Maven en una VPS de 1 vCPU / 2 GB tarda minutos y puede
   quedarse sin memoria. En `despliegue/docker-compose.yml` el `build:` pasa a
   `image: ghcr.io/<usuario>/<repo>:<tag>`. Si el paquete de GHCR es privado,
   la VPS hace `docker login ghcr.io` con un token de solo lectura
   (`read:packages`). Para la prueba en la VM (4 GB) no hace falta: ahí se
   compila en la máquina.
   **Prueba en VM (2026-12-05, rama `prueba/despliegue-vps` en los dos
   repos, carpeta `despliegue/`):** VirtualBox, Ubuntu Server 26.04, 2 vCPU,
   4 GB, 30 GB. Dos gimnasios, cada uno con backend + Postgres propios y su
   red. Resultados:
   - los dos migran V1..V13 solos contra su base y arrancan en ~70 s;
   - aislamiento OK: token de gym-a en gym-b → 401, contraseña de gym-a en
     el login de gym-b → 401 (cada uno con su `JWT_SECRET` y sus usuarios);
   - RAM en reposo: backend ~265 MB, Postgres ~50 MB (~320 MB por gym); el
     sistema entero usa 1,2 GB con dos gyms. Disco: 5,8 GB usados de 30 GB,
     incluida la compilación de Maven;
   - en reposo, 2 GB alcanzan para 2–3 gyms y 8 GB para unos 10; falta
     medir con uso real.
   - Caddy con HTTPS (`local_certs`, dominios `gym-a.localhost` y
     `gym-b.localhost` entrando por el puerto 8443) sirve la web y reenvía
     `/api`. Probado en el navegador: login, refresh por cookie (200), sin
     errores de CORS ni de CSP, los dos gyms a la vez. **Trampa:** sin
     `X-Forwarded-*` el backend ve `http`, así que `CORS_ALLOWED_ORIGINS`
     tiene que llevar el origen exacto, con el puerto si lo hay.
   - `despliegue/backup.sh` (pg_dump por gym, verificado y cifrado con gpg, 7
     diarios + 12 mensuales) y `probar-restauracion.sh`: restaurado en una
     base aparte, filas iguales a la real. Los backups todavía quedan en el
     mismo disco: falta la copia a Drive (paso 2).
   - cron diario a las 3 (`crontab` del usuario `server`) probado: corrió
     solo y dejó los dos backups. **La zona horaria de la VM se pasó a
     `America/Argentina/Buenos_Aires`** (venía en UTC): en la VPS, lo mismo.
   **Para retomar (pausado el 2026-12-05):** la VM `ubuntu server` queda
   apagada, con todo adentro (`~/gym`, backups, `.env` de prueba); se prende
   y `docker compose up -d` en `~/gym/front/despliegue`. Falta:
   `alta-gym.sh` (tercer gym con un comando), nombre y logo por gimnasio
   (`marca.ts`, `index.html`, logo), copia de backups a Drive (en la VPS).
   **Windows del dueño quedó con la seguridad basada en virtualización
   apagada** para que VirtualBox use VT-x. Al cerrar la prueba:
   `C:\Users\lucia\restaurar-seguridad-windows.cmd` como administrador y
   reiniciar (puede pedir rehacer el PIN de Windows Hello).
2. **Backups a Google Drive.** Reusar `backup-base.yml` del backend (pg_dump,
   verificación, cifrado con gpg) pero corriendo con cron **en la VPS**, no
   en Actions, para no abrir Postgres. Subida con `rclone` autorizado con la
   cuenta del dueño (una cuenta de servicio no usa su espacio), limitado a una
   carpeta. Retención con `rclone delete --min-age`. Aviso si falla (ping a
   Healthchecks.io), porque se pierde el mail de GitHub. Probar la
   restauración. Opcional antes de la VPS: sumar el paso de Drive al workflow
   actual.
3. **El escritorio pasa a ser una PWA** (manifest + íconos en este repo)
   y reemplaza al shell de Tauri: sin instalador, sin firma, se actualiza con
   cada deploy. Va **después del dominio**, porque la PWA queda atada a la
   URL. Si se quiere instalador firmado, se publica esa PWA en la Microsoft
   Store con PWABuilder: la Store firma gratis y la cuenta individual es
   gratis desde 09/2025. Azure Artifact Signing **no** está disponible para
   personas en Argentina (solo EE.UU. y Canadá, a 11/2026). Pasar a Electron,
   Rust nativo o .NET no resuelve ni firma ni auto-update.
4. Más adelante: monitoreo de caída, Sentry en el front y CI con lint, test y
   build en cada PR.

**Siguen abiertos de antes:**

- **Datos de prueba en `gym_api_local`** (base descartable), dejados a
  propósito por decisión del dueño:
  - socios 4 a 7 (documentos `PRUEBA…`, `ESTADO…`, `CADENA…`, `CADMES…`),
    creados el 23/09. Pagos anulados: #4, #5, #8 y #10. **#6 ($35.000), #7
    ($1.000) y #9 ($35.000) siguen válidos y suman a septiembre.** El socio 7
    quedó INACTIVO por el bug del estado al anular (arreglado en el backend en
    `de3a0d8`): el estado ya guardado no se corrige solo;
  - la cuenta de staff `prueba_w7` (id 5, GERENCIA). Al 26/09 está
    **activa** y su contraseña **ya no es** `reseteada123` (la cambió el
    dueño en alguna prueba; no se reseteó para no pisarla);
  - lo que el dueño cargó en la prueba en pantalla del 24/09 (un socio con
    cuenta del portal, cobros y alguna anulación);
  - de antes (19/09): el socio Charles Quiroga y la cuenta `gerencia`.
- Se borró `src/pages/Home.tsx`: era código muerto de un tema anterior (ninguna
  ruta lo usaba y usaba colores que ya no existen en `tailwind.config.js`).

## Decisiones cerradas (no reabrir sin volver al documento que las fijó)

- **El access token vive en RAM**, nunca en `localStorage`. La sesión la sostiene
  la cookie HttpOnly + silent refresh.
- **La web tiene tres áreas, no dos**: staff-gerencia, staff-admin y socio. El
  bloqueo actual a GERENCIA es del diseño viejo y se saca en el paso 2.
- **El front no decide permisos.** Esconde por rol; autoriza el backend con 403.
- **El escritorio es un envoltorio de la web** que carga la URL desplegada, no
  un consumidor propio del API y no un bundle local (si empaqueta el SPA, la
  cookie de refresh pasa a ser de tercero y se pierde el silent refresh).
- **Nada se borra**: socios y staff se dan de baja con `PATCH`, los pagos se
  anulan. Si una pantalla parece necesitar un `DELETE`, el que se discute es el
  backend.

## Trampas conocidas

- **La pantalla que miente.** Es el patrón que ya mordió acá: un `catch` que
  devuelve datos inventados hace que un backend caído se vea como un dashboard
  sano. Cualquier dato en pantalla tiene que venir del API o decir que falló.
- **Invalidar de menos.** Cobrar cambia el estado y el vencimiento del socio,
  no solo la lista de pagos. Ver `CHECKLIST-PANTALLA-NUEVA.md` paso 7.
- **Los ids se solapan.** El socio 4 y el empleado 4 no tienen nada que ver:
  `usuarios` y `clientes` son secuencias distintas. Nunca compares un id sin
  saber de qué tabla salió.
- **`codigoActivacion` se ve una sola vez**, en la respuesta del alta del socio.
  No hay endpoint para recuperarlo.

## Historial

- **2026-12-03** — **Cambio de contraseña del socio y reset de acceso
  (rama `feat/cambio-contrasena-y-reset-acceso-socio`).** Acompaña la auditoría
  de seguridad del backend (`feat/auditoria-seguridad-diciembre`, V13).
  - El portal del socio tiene **"Cambiar contraseña"**: reutiliza
    `CambiarContrasena` de `features/cuenta` con `portal="socio"` (otro endpoint,
    vuelve a `/socio/login` con aviso y el email precargado). `LoginSocioPage`
    ahora muestra ese aviso.
  - La lista de socios tiene **"Resetear acceso"** (ADMIN y GERENCIA): confirma
    con `ConfirmarResetAcceso` y muestra el código nuevo con
    `AvisoCodigoActivacion` (título "Acceso reseteado", sin la nota de
    "inactivo hasta su primer pago").
  - Las contraseñas nuevas se validan en **bytes UTF-8** (`src/lib/contrasena.ts`,
    una sola regla para los tres schemas), igual que el backend: una `ñ` ocupa 2.
  - `CONTRATO-API.md`: las dos rutas, el corte inmediato de sesiones del socio, el
    límite en bytes y la lista blanca de `sort` del backend.
  - Tests: 48 → 55. No se probó en pantalla contra el backend real.
  - El trabajo nuevo va en ramas por feature con nombre descriptivo, ya no en
    `RamaLuciano`.

- **2026-11-23** — **Corte inmediato de sesiones de staff (backend `6abc301` y
  `eb794e9`, en `RamaLuciano`, sin mergear).** La baja, el reset y el cambio de
  la propia contraseña ahora invalidan en el acto el access token de esa cuenta
  (antes duraba hasta 30 min), y reactivar no revive los tokens viejos. **El
  front no necesitó cambios de código:** `CambiarContrasena` ya cerraba la
  sesión y mandaba al login con aviso, y a la cuenta dada de baja o reseteada
  la saca el interceptor con `AvisoSesionCerrada`. Solo se actualizaron el
  comentario de `CambiarContrasena.tsx` y `CONTRATO-API.md` §3 (Staff).

- **2026-11-05** — **Dependencias de desarrollo sin vulnerabilidades conocidas.**
  `pnpm audit` marcaba 19 (7 altas, 11 moderadas, 1 baja) en `undici`, `vite`,
  `@vitest/mocker`, `source-map-js` y `postcss-selector-parser`; `--prod` ya daba
  0, así que no llegaban a las dependencias de producción. Suben `vite` 8.3.5,
  `vitest` 5.1.0 y `jsdom` 30.1.3, y por el lockfile `undici` 8.12.3,
  `source-map-js` 1.2.2 y `postcss-selector-parser` 6.1.5. **Vite genera el bundle
  publicado**, así que esto sí cambia lo que se despliega, aunque no sea una
  dependencia de producción. Los saltos de versión mayor (`tailwindcss` 4,
  `typescript` 7, `msw` 3, `@hookform/resolvers` 7) quedan afuera: no arreglan
  nada del audit. `pnpm audit`: 0. `pnpm build`, `pnpm test` (48 de 48) y
  `pnpm lint` en verde.

- **2026-11-05** — **`follow-redirects` 1.16.2 por CVE-2026-116689.** Snyk la
  marcó alta (8.2; GitHub le da 5.9) con "Fixable issues 0" porque llega por
  `axios`, cuyo rango `^1.16.0` ya aceptaba el arreglo: solo cambia
  `pnpm-lock.yaml`, con `pnpm update follow-redirects -r --depth Infinity`. **No
  afectaba a la web publicada**: en el navegador `axios` no usa el adaptador
  `http`, y ni `follow-redirects` ni `sensitiveHeaders` aparecen en el bundle
  (tampoco en `src`). `pnpm build`, `pnpm test` (48 de 48) y `pnpm lint` en verde.

- **2026-10-24** — **Pantalla vacía después del login en el celular.** En el
  Android, al iniciar sesión desaparecía el formulario y quedaba solo el fondo
  (las manchas rojas del `body`); con F5 entraba con la sesión. O sea, React se
  caía en la transición. Causa más probable: `index.html` decía `lang="en"`,
  Chrome traducía sola la página al español, y React se cae cuando el traductor
  le cambia los nodos de texto (el botón "Iniciar sesión" → "Ingresando..." y el
  cambio de pantalla). Seguramente es también el "se quedó cargando" del 23/10.
  Ahora es `lang="es" translate="no"` + `<meta name="google" content="notranslate">`.
  `pnpm build` y `pnpm lint` en verde. **Probado por el dueño en el celular**
  el mismo día: el login entra directo, sin refrescar.

- **2026-10-24 (segundo tramo)** — **Aviso de caída y seguridad de la base.**
  - **Front**: `components/estado/ErrorDeLaApp.tsx` envuelve la app en
    `main.tsx`. Si React se cae al dibujar, se ve "Algo falló en la pantalla"
    con un botón de recargar, en vez del fondo vacío. Es la **única clase** de
    la web, como excepción a `AGENTS.md` §6 decidida por el dueño (React no
    deja atrapar errores de render con hooks), en vez de sumar
    `react-error-boundary`. `pnpm test`: 48.
  - **Backend, `V8__rls_y_checks.sql`**: RLS activo sin políticas en las seis
    tablas (red por si se prende la Data API de Supabase; la app es dueña de
    las tablas y no se entera) y `CHECK` de plata, duración, fechas y
    anulación completa. Quién ve qué lo sigue decidiendo el backend: se revisó
    y un socio solo llega a su propia ficha y a los planes. `mvnw test`: 221.
  - `gimnasio_test` tenía aplicada una V8 "índices rendimiento y limpieza"
    (18/10) sin archivo en ningún lado ni mención en specs: se trató como
    prueba descartada (decisión del dueño), se borró su fila de Flyway y sus 7
    índices.
  - Las dos consultas del comentario de la migración, corridas por el dueño
    en el SQL editor de Supabase el 24/10, **no trajeron filas**: la V8 se
    puede aplicar en producción. Falta desplegarla (merge a `master`) y ver
    que Render arranque.

- **2026-10-24 (tercer tramo)** — **Plata exacta y limpieza de tokens** (fases 3
  y 4a del plan del 24/10).
  - **Backend, `V9__plata_exacta_e_indice_de_tokens.sql`**: `precio` y
    `monto_abonado` pasan de `DOUBLE PRECISION` a `NUMERIC(12,2)`, y en Java de
    `Double` a `BigDecimal` (`models/Plata.java` explica las dos trampas:
    comparar con `compareTo`, nunca `equals`, y normalizar la escala antes de
    responder). Los DTO de entrada rechazan más de dos decimales (`@Digits`).
  - **Limpieza diaria de refresh tokens** (`LimpiezaRefreshTokensService`, a
    las 03:00): borra los de los dos portales vencidos hace más de 7 días, con
    índice por `expiracion` en la misma V9. Cierra el gap de `AUTHZ-MATRIX.md`.
  - **Front**: los formularios de cobro y de plan piden lo mismo que el backend
    (`multipleOf(0.01)`). `CONTRATO-API.md` dice que los montos salen siempre
    con dos decimales.
  - Verificado: `mvnw test` **222** (uno nuevo, el de la limpieza contra la base
    real); `pnpm build`, `pnpm lint` y `pnpm test` (48) en verde.
    `gym_api_local` no tiene montos con más de dos decimales.
  - Las dos consultas del comentario de la V9 (montos con más de dos
    decimales), corridas por el dueño en Supabase el 24/10, **no trajeron
    filas**: la V9 se puede aplicar en producción.
  - **4b, que había quedado afuera de este tramo** (hecha después, ver el
    cuarto tramo; el análisis de abajo sobreestimaba el costo): un usuario de base con permisos
    mínimos. Con un usuario que no sea dueño de las tablas, el RLS de la V8 lo
    deja sin filas y habría que escribir políticas que copian las reglas de
    Java; además Flyway necesitaría otro usuario y dos variables más en Render.
    El riesgo que cubre (inyección SQL) no tiene una puerta abierta hoy (JPA
    con parámetros). Se retoma junto con lo de "subirlo posta".

- **2026-10-24 (cuarto tramo)** — **La app ya no entra a la base como dueña** (4b).
  - Al revisarlo de cerca la cuenta cambió: la app solo borra planes y refresh
    tokens, así que un usuario sin `DELETE` en `pagos`, `clientes` y `usuarios`
    hace que la base imponga "un pago no se borra, se anula" y las bajas
    lógicas. Y no hacen falta políticas de RLS: alcanza con `BYPASSRLS`, que el
    `postgres` de Supabase puede dar (lo confirmó el dueño con `pg_roles`).
  - **Backend, `V10__usuario_de_la_app_con_permisos_minimos.sql`**:
    `gimnasio_runtime` con `SELECT/INSERT/UPDATE` en todo y `DELETE` solo en
    planes y tokens; `ALTER DEFAULT PRIVILEGES` para las tablas futuras; y en
    Supabase les saca todos los permisos a `anon` y `authenticated`. Flyway
    migra con el dueño (`spring.flyway.user`, variables `DB_MIGRATION_*`).
  - **`PermisosDeLaBaseIntegrationTest`**: revisa los permisos de todas las
    tablas y se conecta como `gimnasio_runtime` para confirmar que no puede
    borrar pagos, socios ni cuentas, ni hacer `TRUNCATE`, `DROP` o `ALTER`. La
    suite sigue corriendo como dueño, porque `ConcurrenciaIntegrationTest`
    limpia con `DELETE`. `mvnw test`: **224**.
  - **Local**: se creó `gimnasio_runtime` en el Postgres de la PC (contraseña
    `gimnasio_runtime_dev`, de desarrollo). `application-local.properties`, que
    no está en git, ya usa los dos usuarios. Probado: `gym_api_local` migró a
    la V10 como `gimnasio_app` y las 10 conexiones de la app son de
    `gimnasio_runtime`.
  - **Para producción**: seguir `DESPLIEGUE.md` §3 del backend, "Pasar a la
    V10 una base que ya está andando". Hay que **crear el usuario en Supabase
    antes del merge**: sin él, la V10 falla y Render no arranca.
  - **Desplegado el 24/10, con un tropiezo.** El Render de producción no usa
    `DB_USER`/`DB_PASSWORD` sino `SPRING_DATASOURCE_USERNAME`/`PASSWORD` (los
    documentos decían otra cosa; corregido en `DESPLIEGUE.md`). Los primeros
    deploys fallaron con `permission denied for table flyway_schema_history`:
    `DB_MIGRATION_*` no tenían los datos de `postgres`, así que Flyway entraba
    como `gimnasio_runtime`. Con el dueño en `DB_MIGRATION_*` arrancó. El txt
    con credenciales que había en la PC era de Neon, no de Supabase.
  - **Confirmado en producción**: `pg_stat_activity` muestra las 10
    conexiones del pool como `gimnasio_runtime` (las de `postgres`,
    `authenticator`, `pgbouncer` y `supabase_admin` son de Supabase).
    **Probado en producción** (2026-10-25): cobro y anulación desde la web y el celular,
    y recorrida de dashboard, pagos, planes y socios con renovación de sesión, sin
    errores en el API ni en la consola.

- **2026-10-23 (segundo tramo)** — **Revisión de seguridad general**, en los
  dos repos. Lo que salió y cómo quedó:
  - **Alta, backend: el límite de intentos del login se salteaba** escribiendo
    la ruta de otra forma (`/usuarios/%6cogin`): medido en producción, después
    del 429 de `/login` la variante siguió entrando. Arreglado en
    `RateLimitFilter` (compara la ruta normalizada), con test. Detalle en
    `DESPLIEGUE.md` §7 del backend. **Falta medirlo en producción después del
    despliegue.**
  - **Media, front: la web no mandaba headers de seguridad** (solo HSTS):
    cualquiera podía mostrarla dentro de un iframe (*clickjacking*) y no había
    CSP. Ahora los manda `vercel.json` (ver `STACK.md`, después del proxy).
    Probado con el build servido en local con esos mismos headers: la página,
    los estilos y la fuente Inter cargan sin violaciones en la consola, y el
    iframe queda bloqueado. **Falta mirarlo en Vercel** (login, una pantalla
    de staff y el escritorio, que carga la misma URL).
  - **Baja, backend: el default de la cookie era `SameSite=None`.** Producción
    ya tenía `Lax` por variable; ahora `Lax` es también el default del código.
  - **Baja, front: dependencias.** `zod` 4.6.5 → 4.6.7 y `follow-redirects`
    (de `axios`) 1.16.0 → 1.16.1. No afectaban a la web en la práctica, pero
    `pnpm audit --prod` queda sin vulnerabilidades.
  - **Revisado y bien**: reglas de rol por ruta en el backend, ownership del
    socio, sin sumideros de XSS en el front, token en RAM, errores sin
    detalles internos, Swagger y Data API de Supabase apagados.
  - **Siguen aceptados** (sin cambios): el rate limit agrupa por IP de Vercel,
    la sesión de una cuenta dada de baja dura hasta 30 minutos, y dos refresh
    simultáneos dan dos tokens vigentes.
  - Verificado: backend `mvnw test` (**221**, 0 fallos); front `pnpm build`,
    `pnpm lint` y `pnpm test` (46) en verde.

- **2026-10-23** — **La sesión de staff, probada en un celular** (Xiaomi con
  Chrome, URL publicada): login, F5 y cerrar y reabrir el navegador mantienen
  la sesión. Sin cambios de código.
  - El primer intento se quedó cargando después del login y el F5 volvió al
    login; al rato anduvo con todo. No se encontró la causa ni en la web ni en
    la cookie (por el proxy sale `Secure; HttpOnly; SameSite=Lax; Path=/`, o
    sea que `REFRESH_COOKIE_SAMESITE=Lax` ya está cargada en Render). Lo más
    probable es lentitud de Render o de Supabase en ese momento; no se
    confirmó con los logs.
  - Se sospechó del pool que se vacía al minuto (el de Neon), pero ya se había
    sacado al pasar a Supabase (backend, `af23453`). No hubo que tocar el
    backend.
  - El error `schema "pg_pgrst_no_exposed_schemas" does not exist` que muestra
    Supabase es la Data API apagada, como pide `DESPLIEGUE.md`: PostgREST
    apunta a ese esquema inexistente para no publicar ninguno. No es de la app.
  - Se corrigieron las menciones a Neon que habían quedado en `STACK.md`,
    `specs/README.md` y esta bitácora.

- **2026-10-05** — **Planes sin leyendas de más.** Se sacó "Es el monto mínimo
  del cobro: el backend rechaza un pago menor" de la tarjeta de cada plan, y la
  descripción del modal de alta/edición ("El precio es el mínimo del
  cobro..."). La regla sigue igual; se avisa donde importa, en el formulario de
  cobro. Verificado: `pnpm build` y `pnpm lint` en verde.

- **2026-10-04 (segundo tramo)** — **Socios por estado, y el dashboard que lleva ahí.**
  - **Backend** (`IdeaProjectspi`, sin commit): `GET /clientes` acepta
    `?estado=` (opcional; un estado inexistente → 400) y se puede ordenar por
    `ordenEstado`, un `@Formula` de solo lectura en `Cliente` que da ACTIVO,
    MOROSO, INACTIVO (por `estado` queda alfabético). El esquema no cambia.
    `@AllArgsConstructor` se reemplazó por un constructor con los 9 campos que
    se guardan, para no sumarle a mano un campo que calcula la base. 3 tests de
    integración nuevos; la suite completa (220) en verde. `CONTRATO-API.md` y
    `AUTHZ-MATRIX.md` actualizados.
  - **Socios**: chips Todos / Activos / Morosos / Inactivos que viven en la URL
    (`?estado=`, validado contra `ESTADOS_SOCIO`), y la columna Estado se puede
    ordenar. Durante una búsqueda los chips y el orden se deshabilitan:
    `/clientes/buscar` no acepta ni `estado` ni `sort`.
  - **Dashboard**: "Socios registrados" y "Socios activos" pasaron a ser
    "Socios activos" y "Socios morosos", las dos de `GET /dashboard/socios`, y
    abren `/staff/socios?estado=...`. Una `TarjetaKpi` con enlace ahora es
    clickeable entera (también la de ingresos); mientras carga o si falló, no.
  - Verificado: build, lint y 46 tests; el filtro, el orden y el 400 probados
    con curl contra el backend local. **Falta mirarlo en el navegador** (la
    extensión de Chrome no respondió en esta sesión).
  - **Abierto**: el cambio del backend hay que desplegarlo en Render antes que
    la web; si no, en producción los chips no filtran (el backend ignora
    `estado`) y ordenar por Estado responde 400.

- **2026-10-04** — **Fuera de la vista del dueño lo que es guía nuestra.**
  - El cartel "API: Producción/Local" (pie del login y sidebar del staff) solo
    se muestra fuera de producción, así que en local seguimos viendo "Local".
  - Se sacó "El token de sesión vive solo en memoria" del pie del login.
  - `ErrorDeCarga` ya no muestra la línea `HTTP {status}` en producción.
  - El error sin conexión dice "Revisá la conexión a internet y reintentá" en
    vez de "Verificá que el API esté levantada".
  - Verificado: `pnpm build`, `pnpm lint` y los 46 tests en verde.

- **2026-09-28** — **El escritorio apunta a producción y tiene instalador**
  (8.3 cerrado).
  - `frontendDist` = `https://gimnasioathletics.vercel.app`. La app pasa a
    llamarse **Athletics** (nombre, ventana e instalador) y el ícono sale del
    `favicon.svg` de la web; el `identifier` (`ar.gimnasio.escritorio`) no se
    tocó.
  - Instalador NSIS en español, por usuario (sin pedir administrador), de
    1,8 MB. Se lleva a la PC en un pendrive: es un solo `.exe`.
  - **Probado por el dueño**: lo instaló con el `.exe` y la app carga la web
    publicada y sostiene la sesión.
  - No está firmado (SmartScreen avisa "editor desconocido") y no tiene
    auto-update: los cambios de la web llegan solos; solo se reinstala si
    cambia el shell.

- **2026-09-26 (segundo tramo)** — **La marca: Athletics y su símbolo.**
  - El nombre era "IRONGYM", escrito a mano en tres lugares, y la pestaña
    decía "gym-frontend" con el rayo violeta de Vite. Ahora el nombre vive en
    `lib/marca.ts` (`NOMBRE_GIMNASIO`); el `<title>` de `index.html` no puede
    importarlo, así que si cambia se cambia en los dos.
  - El logo lo pasó a SVG Gemini a partir del original. De ese SVG se usa
    **solo el símbolo** (la A roja atravesada por la barra), en
    `public/logo-athletics.svg`, sin fondo (el hueco de la A es una máscara) y
    con `LogoGimnasio` en `components/ui`. Las letras del SVG eran texto que
    depende de las fuentes de cada equipo, así que "ATHLETICS" y "• GIMNASIO •"
    los escribe la web con Inter. Reemplaza a la mancuerna de `lucide` en el
    login, el menú (escritorio y celular), la pantalla de carga y el portal
    del socio. `favicon.svg` es el símbolo sobre un cuadrado oscuro.
  - **Provisorio hasta compararlo con el original**: el bloque blanco que
    cuelga debajo de la barra parece un error del redibujo, y a 16 px el
    favicon casi no se lee (quizás convenga solo la A con un tramo de barra).
    Corregirlo es tocar solo esos dos `.svg`. El dueño lo vio andando y le
    pareció bien.
  - Falta el ícono de pantalla de inicio del iPhone (`apple-touch-icon`, tiene
    que ser PNG): conviene hacerlo con el logo definitivo.
  - Se borraron los restos de la plantilla de Vite que nadie usaba
    (`src/assets/hero.png`, `react.svg`, `vite.svg` y `public/icons.svg`).
  - Verificado: `pnpm build`, `pnpm lint` y `pnpm test` (46).

- **2026-09-26** — **La web, publicada en Vercel** (paso 8.0 cerrado), en
  `https://gimnasioathletics.vercel.app`. Sin cambios de código en el front.
  - Antes de crear el proyecto se simuló el build de Vercel: `git archive` de
    `master` (sin `.env`) instalado y compilado con **pnpm 10**, que es lo que
    usa Vercel para un lockfile 9.0 (acá se usa pnpm 11). Salió en verde sin
    ninguna variable y el bundle no menciona `localhost`. Si algún día Vercel
    falla en el install, la primera sospecha es esa diferencia de versión.
  - Verificado contra la URL publicada: la raíz y una ruta interna
    (`/staff/clientes`) devuelven la web, y `/api/v1/clientes` sin token lo
    responde Spring con su 401: el rewrite a Render anda.
  - **CORS: el login anda sin agregar el dominio**, y no por casualidad. En
    Render, Spring Boot detecta la plataforma y procesa solo los
    `X-Forwarded-Host/Proto` que manda Vercel, así que un pedido de la web por
    el proxy le llega como del mismo origen y el filtro de CORS no se mete.
    Medido: el mismo `Origin` de la web da 401 por Vercel y 403 "Invalid CORS
    request" directo a Render. Como eso depende de una detección automática
    que el backend no configura, igual se recomienda cargar el dominio en
    `CORS_ALLOWED_ORIGINS`.
  - **Rate limit del login detrás de Vercel: agrupa por IP de Vercel.**
    Medido con logins fallidos contra un email inexistente:
    - directo a Render con `X-Forwarded-For` falso → 429 al sexto: toma la IP
      real, no se deja engañar;
    - por Vercel con `X-Forwarded-For` falso → Vercel lo pisa, tampoco;
    - por Vercel sin header → casi nunca llega al 429: la clave es la IP de
      salida de Vercel, que rota entre unas pocas.
    La IP del usuario no llega a la posición de `X-Forwarded-For` que lee el
    filtro. Pasar `RATE_LIMIT_TRUSTED_PROXIES` a 2 (lo que decía B8) no se
    probó, pero por cómo se comporta lo esperable es que no cambie nada; el
    razonamiento está en `DESPLIEGUE.md` §7 del backend. Efecto: los usuarios
    de la web comparten unos pocos cupos de 5 por minuto. El arreglo va en el backend (leer la IP de un header de
    Vercel, a confirmar con un log cuál llega) y el dueño lo dejó para cuando
    se suba en serio.
  - **8.1 con staff, probado en Chrome** contra la URL publicada (por
    JavaScript sobre el DOM: la ventana estaba oculta). Render se reinició
    en el medio porque el dueño estaba tocando variables, y eso no rompió
    ninguna prueba:
    - con una cookie que ya había en ese Chrome, la web **recuperó la sesión
      sola por el proxy** (`refresh 200`), y el F5 la volvió a mantener;
    - las cinco pantallas de ADMIN responden 200, sin errores en pantalla ni
      en la consola. La base de producción está casi vacía: sin socios ni
      pagos ("Todavía no hay socios cargados"), solo el admin en Staff, y los
      dos planes sembrados con el mensual ya en $35.000;
    - "Cerrar sesión" llama a los dos `/logout` (200) y el F5 posterior queda
      en el login (`refresh 401`), sin el aviso de cierre por el servidor: la
      cookie se revoca de verdad en producción;
    - tiempos: con la base dormida o Render arrancando, las primeras
      peticiones tardaron 2 a 4,5 s; con todo despierto, 350 ms a 1 s
      (`ganancias-por-mes` es la más lenta, ~1 s).
    - No se pudo verificar desde el navegador si `CORS_ALLOWED_ORIGINS` y
      `REFRESH_COOKIE_SAMESITE` ya están cargadas (ver el punto de CORS de
      arriba; la cookie es HttpOnly): se confirma en el panel de Render.

- **2026-09-25 (quinto tramo)** — **Los casos 7, 9 y 10 de la revisión**, que
  habían quedado para después del MVP. Sin dependencias nuevas.
  - **Caso 7, varias pestañas refrescando a la vez.** La cola del interceptor
    ordena los refresh de una pestaña, pero la cookie es una sola para todas:
    al restaurar el navegador con dos pestañas abiertas, las dos refrescaban
    con la misma cookie, `/refresh` la rotaba y la segunda quedaba en el login.
    Ahora login, refresh y logout de cada portal pasan por un candado de Web
    Locks (`conCandado` en `auth/api.ts`, nombre `gym.cookie.<portal>`): la
    segunda pestaña espera y sale con la cookie ya rotada. De paso, un logout
    ya no puede terminar antes que un refresh en vuelo que vuelva a dejar la
    cookie viva en la PC del mostrador. Sin Web Locks se sigue sin candado.
  - **Caso 9, el motivo del cierre.** El backend responde el mismo 401 para
    una baja, un cambio de contraseña o una sesión cerrada desde el otro
    portal, así que el front no puede decir cuál fue. Lo que sí sabe es que no
    fue el usuario: `cerrarSesion('servidor')` (lo usa el interceptor) deja
    `cerradaPorElServidor` en el store, y los dos logins muestran
    `AvisoSesionCerrada`. El de staff dice que consulte con un administrador si
    sus datos ya no funcionan: sin eso, el empleado dado de baja recibía
    "credenciales incorrectas" y reintentaba hasta el rate limit. El aviso se
    borra al volver a entrar.
  - **Caso 10, `?pagina=` fuera de rango en Pagos.** Una página que no existe
    viene vacía aunque el mes tenga cobros, y la pantalla decía "No hay cobros
    en …". Ahora salta a la última página (`<Navigate replace>`). Una página
    absurda (`?pagina=999999999`) puede terminar en un error del backend, que
    se muestra como error: no miente.
  - Verificado: `pnpm build`, `pnpm lint` y `pnpm test` (**46**, antes 40).
    Los tests del candado se corrieron también con el candado apagado y
    fallan, así que prueban lo que dicen.
  - **Probado en Chrome el 26/09** contra el backend local (la ventana estaba
    oculta, así que por JavaScript sobre el DOM y sin capturas):
    - Caso 7: dos refresh "crudos" escalonados 0–2 ms dieron 401 en 3 de 10
      pares; con `refrescarSesion` (candado), 0 de 10. En local la ventana es
      de 1–2 ms porque la ida y vuelta dura eso; en producción es casi toda la
      ida y vuelta. Dos pestañas recargadas con 1 ms de diferencia volvieron
      las dos con la sesión.
    - Caso 9: cookie revocada en el servidor + access token inválido →
      `clientes 401`, `refresh 401`, login con el aviso. Con un login fallido
      el aviso sigue junto a "Credenciales incorrectas"; al entrar se borra.
      "Cerrar sesión" con el botón no lo muestra, y el F5 posterior queda en
      el login.
    - Caso 10: septiembre con `?pagina=50` salta a la 0 (16 registros);
      enero con `?pagina=3` se queda y dice "No hay cobros" (es verdad).
      "Atrás" no vuelve a la página 50.
  - **Visto del lado del backend, sin pedido todavía:** dos refresh con la
    misma cookie que llegan juntos (0 ms) dan **200 los dos**: `validar` y
    `rotar` no bloquean la fila, así que un refresh token se convierte en dos
    vigentes. Con el candado el front ya no lo provoca; solo importaría si
    algún día se hace la detección de reuso (`DESPLIEGUE.md` §6).

- **2026-09-25 (cuarto tramo)** — **Shell de escritorio probado** y un
  arreglo de layout.
  - **Probado a mano por el dueño en la ventana de Tauri**, con la web en :5173
    y el API local: login, F5 sin perder la sesión, cerrar y reabrir la app
    entrando directo (WebView2 guarda la cookie de refresh en disco), y logout
    que al reabrir pide el login otra vez. También la pasada de W14 con
    GERENCIA: en Planes no aparecen crear, editar ni eliminar.
  - **El sidebar del staff queda fijo en escritorio** (`md:sticky md:top-0
    md:h-screen` en `StaffLayout`). Antes era `md:static` y se estiraba con la
    página, así que con una lista de socios larga "Cerrar sesión" quedaba al
    final de todo. En celular no cambia: ya era un panel `fixed`.
  - **B6 y B7 aplicados** (el backend los entregó en `1b53fa2`).
    `useGananciasDeMeses` pasó de 12 peticiones a una sola a
    `GET /dashboard/ganancias-por-mes`, con `desde` y `hasta` explícitos
    (el primer y el último mes del eje, así el gráfico y la respuesta salen
    del mismo "hoy"). Se fue el `combine` de "si falla uno, falla todo": el
    backend ya trae los meses en cero. El hook devuelve la misma forma, así
    que el gráfico, la tabla y los estados no cambiaron. Deja de compartir
    cache con `useGananciasMensuales`, pero cuelga de `['dashboard']`, así que
    lo invalidan las mismas escrituras. En `CONTRATO-API.md` quedó el endpoint
    nuevo, y el `sort` con un campo inexistente ahora figura como 400 (también
    en los comentarios de `useOrden` y `socios/api.ts`).
  - Verificado: `pnpm lint`, `pnpm build` y `pnpm test` (40) en verde; el
    endpoint existe en el backend local (401 sin token). **Falta mirar el
    gráfico del dashboard con ADMIN** para confirmarlo en pantalla.

- **2026-09-25 (tercer tramo)** — **El front, a tono con la revisión del
  backend** (casos borde + B9, en el working tree de `RamaLuciano` del backend,
  sin commitear; 211 tests en verde según su resumen).
  - Se leyó el diff del backend, no solo el resumen (venía cortado).
  - **B9 resuelto** en el backend. El front sigue sin mandar el Bearer en el
    logout: no lo necesita.
  - **Espejo en `zod` de los topes nuevos**, con los mismos mensajes:
    contraseñas de 8 a 72 (cuenta, staff, registro del socio); socio con
    `nombre`/`apellido` hasta 100 y `telefono` hasta 50; email hasta 150;
    nombre de staff hasta 100; plan con nombre hasta 100, precio hasta
    1.000.000.000 y duración hasta 3660 días; cobro con monto hasta
    1.000.000.000 y **fecha de pago no futura** (además `max` en el input de
    fecha).
  - La búsqueda vacía (400 nuevo) no hacía falta tocarla: el front solo
    busca con texto.
  - `CONTRATO-API.md` al día: 400/404/405/415 que antes eran 500, rate limit
    del registro, email en minúsculas, topes, fecha futura y el bloqueo del
    cobro concurrente.
  - Verificado: `pnpm build`, `pnpm lint` y `pnpm test` (40) en verde.

- **2026-09-25 (segundo tramo)** — **Revisión de seguridad y casos límite
  antes del MVP**, y el arreglo de los primeros tres grupos. Sin dependencias
  nuevas.
  - **Vulnerabilidad: el logout no cerraba la sesión.** Mandaba el Bearer, y
    con el token vencido el filtro JWT del backend respondía 401 antes del
    logout; el front se tragaba el error y mostraba el login con la cookie
    viva. En la PC del mostrador, F5 entraba como la persona anterior (también
    ADMIN). Ahora `logout` no manda `Authorization`, **cierra los dos
    portales** (`logoutDeTodo`) y tira el error: `auth/useCerrarSesion.ts`
    solo manda al login si el servidor confirmó, y si no, avisa y deja
    reintentar. Pedido **B9** al backend para que no dependa del front.
  - **Otras pestañas**: el logout se avisa por `BroadcastChannel`
    (`auth/sincronizacion.ts`) y las demás se cierran solas.
  - **Cache**: `queryClient` pasó a `api/queryClient.ts` y la sesión lo vacía
    al cerrar y cuando entra otra persona (no en el silent refresh).
  - **Login en un portal cierra la sesión del otro**, que si no quedaba viva
    en su cookie.
  - **Un error pasajero ya no saca al usuario**: el interceptor y el arranque
    cierran la sesión solo si el refresh responde 401/403
    (`sesionRechazada`). En el arranque, si el servidor no responde, se
    muestra el error con "Reintentar" en vez del login, y a los 8 s se avisa
    que el servidor puede estar arrancando.
  - **Timeout de 100 s** en las dos instancias de axios (`TIMEOUT_MS`), con
    mensaje propio, y mensajes para 502/503/504.
  - **Cobro con resultado incierto** (sin respuesta o 5xx): se refresca el
    listado igual y el botón queda bloqueado, con el aviso de mirar el
    vencimiento del socio antes de volver a cobrar (`resultadoIncierto`).
  - Verificado: `pnpm build`, `pnpm lint` y `pnpm test` (**40**, antes 31).
    En Chrome contra el backend local: el logout llama a los dos portales
    (200), la otra pestaña vuelve sola al login y el F5 después del logout se
    queda en el login (refresh 401).
  - **Sin probar en pantalla**: la pantalla de arranque con el backend
    apagado, y el cobro incierto (hace falta cortar el backend en el medio).
  - **Quedan para después del MVP** (casos 7, 9 y 10 de la revisión): varias
    pestañas refrescando a la vez, el motivo del cierre de una cuenta dada de
    baja, y un `?pagina=` fuera de rango en Pagos.

- **2026-09-25** — **Revisión del alcance antes de producción, y W14.**
  - Se comparó la web contra `ARQUITECTURA-APPS.md` §2.1 (no contra los
    tickets). Todo lo de GERENCIA y ADMIN estaba, salvo **planes: modificar y
    eliminar**, que el alcance pedía y ningún ticket W recogió. La bitácora
    decía "completa para el alcance" y no lo estaba.
  - **W14**: `FormularioPlan` (alta y edición) y `ConfirmarEliminacionPlan`
    en `features/planes/components/`, botones solo para ADMIN en
    `PlanesPage`. Sin dependencias nuevas.
  - **Corrección del contrato**: borrar un plan con pagos es **400**, no 409
    (`PlanServiceImpl.eliminar` → `IllegalArgumentException`). Arreglado en
    `CONTRATO-API.md` §2 y §3.
  - Verificado: `pnpm build`, `pnpm lint` y `pnpm test` (31) en verde.
  - **Probado en pantalla con ADMIN contra el backend local** (Claude in
    Chrome, sesión iniciada por el dueño): validación del formulario vacío;
    alta de "Prueba W14"; edición del precio, y el formulario de cobro tomó el
    precio nuevo al instante (sin registrar el pago); eliminación del plan de
    prueba; y el intento de borrar "Pase Mensual" mostró el mensaje del
    backend tal cual y no borró nada. La base quedó como estaba.
  - **Falta**: entrar con GERENCIA y confirmar que no aparecen los botones.

- **2026-09-24 (después del cierre)** — **Los `.env` salen del repo**, a pedido
  del dueño. `.gitignore` ya los listaba pero no servía: estaban commiteados, y
  git solo ignora lo que no sigue. Se sacaron del índice con `git rm --cached`
  (siguen en disco) y `.gitignore` pasó a `.env` / `.env.*` con la excepción
  `!.env.example`, que antes también se ignoraba y es justo la que tiene que
  subirse. No tenían secretos (URLs públicas), así que no se reescribió el
  historial.
  - **Riesgo que esto abría y se cerró**: sin `.env.production` en el repo, el
    build de Vercel habría salido apuntando a `localhost:8080`, roto y sin
    avisar. Ahora `config.ts` usa por defecto, en modo producción, el API
    relativo y el cartel "Producción". **Verificado compilando sin
    `.env.production`**: `baseURL` vacío, sin `localhost:8080`, y el cartel
    resuelto a "Producción" en el bundle. **En Vercel no hay que cargar
    variables.**
  - `.env.example` documenta todas las variables de los dos modos.
    `STACK.md` §4.1 al día.

- **2026-09-24 (cierre)** — Se ordenó lo que queda. El dueño **pausó la
  publicación** para charlar con el dueño del gimnasio si conviene un hosting
  pago, y le pasó al backend **B6, B7 y B8.1**. Se revisó la máquina para
  Tauri: hay WebView2 y `winget`, faltan Rust y las Build Tools de C++ (se
  instalan el 25/09). El 8.0 del front quedó hecho y sin commitear: lo
  commitea y pushea el dueño. Próximo paso: el shell (8.2), que no depende del
  hosting.

- **2026-09-24 (segundo tramo)** — **Paso 8.0: preparar la web para
  publicarse.** Decisiones del dueño: **Vercel con proxy** y **Tauri** para el
  shell.
  - **Hallazgo que ordenó el paso**: el shell carga la web *publicada*, y la
    web no estaba publicada. Y publicada con el API en otro dominio, la cookie
    de refresh ya es de tercero en el navegador: Safari la bloquea y un socio
    con iPhone perdería la sesión con cada F5. Con el rewrite `/api/*` →
    Render (`vercel.json`) la cookie queda del dominio de la web.
  - `VITE_API_URL` vacía en producción, y `config.ts` pasó de `||` a `??`
    (con `||` el string vacío caía en `localhost:8080`). Verificado en el
    bundle: `baseURL` vacío en las dos instancias de axios, y ni la URL de
    Render ni `localhost:8080` adentro.
  - `pnpm dev:prod` sigue andando con un **proxy de Vite** (`API_PROXY_TARGET`
    en `.env.production`, sin `VITE_`: no va al bundle). Probado en el puerto
    5174 contra el backend real: el login inválido volvió el 401 de Render.
  - **Del backend salieron dos cosas** (van en B8): el rate limit del login
    comparte un solo balde entre todos los usuarios (ya hoy, por el proxy de
    Render), y el **cold start** de Render tardó más de 90 s la primera vez.
  - Verificado: `pnpm build`, `pnpm lint` y `pnpm test` (31) en verde.

- **2026-09-24** — **Prueba en pantalla de toda la web**, hecha por el dueño
  contra el backend local, con la lista de nueve secciones. **Todo dio lo
  esperado**:
  1. GERENCIA ve solo Socios y Planes, las rutas de ADMIN escritas a mano
     redirigen, y cobra.
  2. El cobro anticipado se encadena al vencimiento vigente, el listado se
     actualiza sin recargar, y la fecha pasada avisa.
  3. Socios arranca por apellido, los encabezados ordenan, y en la búsqueda no
     se ofrecen.
  4. Dashboard: gráfico, tooltip, clic al desglose, vista de tabla, y la
     tarjeta de activos baja al dar de baja a alguien.
  5. Pagos (W12/W13): total igual al del dashboard, meses, orden, anulación
     con motivo, el 400 del encadenado, y el socio sigue ACTIVO si le queda
     otro pago (el arreglo `de3a0d8` del backend).
  6. Cuentas de staff (W7): alta, baja, "reactivala", reactivar y reset.
  7. Cambiar la propia contraseña (W8): la actual mal no cierra la sesión; la
     buena manda al login con aviso. `gerencia` quedó con `gerencia123`.
  8. Portal del socio (W10) de punta a punta, en ventana privada.
  9. F5, **la expiración del token a los 30 minutos** (un solo `/refresh`) y
     el backend caído (cada pantalla dice que no pudo conectar).
  - **Un solo hallazgo, de diseño**: el padrón estaba ordenado por apellido
    pero mostraba "Ana Pérez", así que el orden no se notaba. Ahora Socios y
    Pagos muestran **"Pérez, Ana"**; el resto de la web (modales,
    comprobante, portal) sigue con el nombre primero.
  - Además: pedido **B7** al backend en `TICKETS.md` §6 (el `sort` con un
    campo inexistente da 500 porque `PropertyReferenceException` cae en el
    handler genérico; verificado en `GlobalExceptionHandler`).

- **2026-09-23 (séptimo tramo)** — **Paso 6, el gráfico del dashboard.** Sin
  dependencias: **`recharts` se descartó** (decisión del dueño; razones en
  `STACK.md` §2.4).
  - **Ingresos de los últimos 12 meses en columnas**, entre las tarjetas y la
    tabla de socios. Se siguió el método del skill `dataviz`: forma primero
    (magnitud en el tiempo, una serie → columnas), color al final y
    **validado con su script** contra la superficie real de las tarjetas
    (`#16161b`): el azul `#3987e5` pasa con 4.95:1. El rojo de la marca no se
    usa para datos porque en esta UI significa error.
  - **El mes en curso va rayado y con "en curso"**: todavía está sumando, y sin
    esa marca parecería que la facturación se cayó. El rayado es la única
    textura del gráfico y marca un estado, no decora.
  - Tooltip por mes (el valor primero), foco por teclado, **clic abre el
    desglose de ese mes en Pagos** (W13), una sola etiqueta directa en el
    máximo, y **"Ver como tabla"** para que ningún valor dependa del mouse.
  - **Datos**: 12 peticiones en paralelo a `ganancias-mensuales`
    (`useGananciasDeMeses`), con la misma clave de cache que el resumen de
    Pagos. **Si falla una, falla la serie entera** con su mensaje: un gráfico
    con un hueco mentiría que ese mes no entró plata. Pedido de un endpoint
    con la serie anotado en "Abierto".
  - **Se miró renderizado** (capturas con Edge headless, con el CSS real del
    build) y apareció un caso que el código no mostraba: un mes con $1.000 al
    lado de uno con $1,5 M no se veía, igual que uno en cero. Ahora todo
    valor mayor a cero mide al menos 2 px.
  - `formatearPesosCompacto` a mano ("$35 mil", "$1,2 M"): el `compact` de
    Intl en es-AR mezcla "K" y "k" y mete espacios.
  - Verificado: `pnpm build`, `pnpm lint` y `pnpm test` (31) en verde.

- **2026-09-23 (sexto tramo)** — **Paso 4, ordenar los listados contra el
  servidor.** Sin dependencias: **`@tanstack/react-table` se descartó**
  (decisión del dueño; razones en `STACK.md` §2.2).
  - `lib/useOrden.ts` guarda columna y dirección y arma el `sort` de Spring con
    un **desempate por id** (sin él, dos filas iguales cambian de lugar entre
    páginas y un socio puede aparecer en dos o en ninguna).
    `components/ui/EncabezadoOrdenable.tsx` es el `<th>` clickeable, con
    `aria-sort`.
  - **Lista cerrada de columnas** por listado (`ORDENABLES_*` en cada
    `api.ts`, que es donde vive lo que el backend acepta). Verificado contra el
    backend: un campo inexistente da **500**, así que no se manda nada que no
    esté en la lista.
  - Socios arranca **por apellido** (antes salía en el orden de la base), y se
    ordena por socio o documento. "Vence" y "Plan" no se ordenan porque se
    calculan de los pagos; "Estado" tampoco, porque la base lo ordenaría
    alfabético. En la búsqueda los encabezados no se ofrecen: `/buscar` no
    acepta `sort`.
  - Pagos se ordena por socio (`cliente.apellido`, anidado: verificado), fecha
    o monto, y arranca por fecha descendente. Cuentas, por usuario, rol o
    estado, y arranca con las activas primero.
  - Cambiar el orden vuelve a la primera página.
  - Verificado: `pnpm build`, `pnpm lint` y `pnpm test` (31) en verde; los
    `sort` que arma cada listado se probaron contra el backend local.

- **2026-09-23 (quinto tramo)** — **Paso 7, tests.** Dependencias nuevas, las
  de `STACK.md` §7 más una que faltaba en el comando: `vitest`,
  `@testing-library/react`, `@testing-library/dom` (par obligatoria),
  `@testing-library/jest-dom`, `jsdom` y `msw`. Se corren con `pnpm test`.
  - **El alcance es el de §2.6, ni más ni menos**: el interceptor (9 tests,
    con `msw` en entorno Node), los guards (11) y los días hasta el
    vencimiento (11).
  - **Cada test se vio fallar**: se rompió a propósito el código que prueba y
    se comprobó que el test lo detecta. Sin la cola del interceptor fallan 2;
    si el refresh fallido no limpia la sesión, 1; si el guard ignora el rol,
    2; con el vencimiento leído en UTC contra el "ahora" local, 8. Todo se
    restauró y se verificó idéntico al commit.
  - **Lo que se aprendió de eso**: la primera rotura de fechas (`new Date` en
    las dos puntas de la resta) **no** era un bug: las dos fechas se corren
    igual y la diferencia da bien. El off-by-one de verdad aparece al mezclar
    una fecha leída en UTC con el "ahora" local. Se corrigió el comentario de
    `lib/fechas.ts`, que lo explicaba mal.
  - Zona horaria de los tests fijada a Argentina en `vite.config.ts`, para
    que el borde de las 23:30 dé igual en cualquier máquina (y en un CI en
    UTC).

- **2026-09-23 (cuarto tramo)** — **W7, cuentas de staff**. Sin dependencias
  nuevas. Feature nueva `features/staff`, pantalla `/staff/cuentas` con el
  ítem "Staff" en el menú, solo ADMIN.
  - Listado con las activas primero y las dadas de baja al final
    (`sort=activo,desc&sort=nombre,asc`), cada una con su acción: dar de baja
    o reactivar (el mismo `PATCH`), y resetear la contraseña.
  - **Reactivar es el camino, no crear otra igual.** El nombre de una cuenta
    dada de baja sigue ocupado, y el 400 del alta ya lo dice ("Reactivala en
    vez de crear una nueva"). El listado tiene el botón a mano.
  - **Sobre la propia cuenta no se ofrece ni la baja ni el reset**, porque el
    backend rechaza las dos (400). Para la propia está "Cambiar contraseña" del
    menú (W8). "Es el último administrador" no se adivina: si pasa, se muestra
    el 400. Comparar el id propio con el de la fila es seguro porque los dos
    son de `usuarios`.
  - El campo del reset se llama `nuevaContrasena`, como en el DTO, para que el
    400 de validación caiga en él.
  - **Corrección al contrato**: el nombre de usuario repetido es **400, no
    409**, y el reset también revoca sesiones.
  - Verificado por API (16/16). **No se probó "último administrador"**: habría
    que dar de baja la cuenta `admin`.
  - **Incidente de git, sin pérdidas.** El 23/09 a las 17:08 el `.git` local
    apareció recreado (sin objetos, con `RamaLuciano` vacía): la historia
    local se fue, pero toda estaba en GitHub (`master`, PR #1 mergeado en
    `d8312cc`). Se reconectó con `git reset origin/master` —sin `--hard`,
    verificando que ningún archivo cambiara— y W7 + W8 se commitearon encima.
    Si vuelve a pasar: la copia buena es `origin/master`.

- **2026-09-23 (tercer tramo)** — **W8, cambiar la propia contraseña**. Sin
  dependencias nuevas. Feature nueva `features/cuenta`.
  - Botón "Cambiar contraseña" en el pie del menú del staff, para los dos
    roles. Pide la actual, la nueva (mínimo 8, distinta de la actual) y
    repetirla; las dos primeras reglas son espejo del backend.
  - **Después del cambio, la web cierra la sesión sola** y manda al login con
    un aviso y el usuario ya escrito. Verificado contra el backend: el cambio
    revoca los refresh tokens pero **el access token viejo sigue sirviendo**
    hasta que vence. Sin el cierre explícito, la web seguiría andando hasta 30
    minutos y después te sacaría sin explicación.
  - La actual equivocada es un **400, no un 401**, así que el interceptor no la
    toma como sesión vencida; se muestra arriba del formulario.
  - Verificado por API con la cuenta `gerencia` (9/9), y su contraseña quedó
    restaurada a la original.

- **2026-09-23 (segundo tramo)** — **W12 (anular) y W13 (desglose del mes)**,
  juntos porque son la misma pantalla. Sin dependencias nuevas.
  - **Pagos pasó a ser el desglose de un mes** con un selector ‹ mes ›. El mes
    y la página viven en la URL (`/staff/pagos?anio=2026&mes=9&pagina=0`): la
    tarjeta "Ingresos del mes" del dashboard linkea al mes que sumó el backend,
    y un F5 no te devuelve al mes en curso.
  - **El total de arriba y la tabla coinciden por construcción, no porque el
    front los sume.** Los dos filtran por `fechaPago` del primer al último día
    del mes (`rangoDelMes` en `lib/fechas`). El total sale de
    `ganancias-mensuales` —el mismo número del dashboard— y excluye los
    anulados; la tabla los muestra tachados. Sumar la tabla en el navegador
    daría el total de 20 filas, no del mes.
  - **Orden**: `sort=fechaPago,desc&sort=id,desc`. Axios por defecto manda los
    arrays como `sort[]=…`, que Spring **ignora sin avisar**; se usa
    `paramsSerializer: { indexes: null }` en `listarPagos` (verificado con
    `axios.getUri`).
  - **Anular** (`ConfirmarAnulacion`): botón en cada fila válida, motivo
    obligatorio de hasta 300 caracteres, y dice claro que no se borra nada. El
    400 del pago encadenado (Fase 9) aparece arriba del formulario tal cual,
    porque ya nombra al pago que hay que anular primero. Invalida socios, pagos
    y dashboard: anular puede devolver al socio a su vencimiento anterior.
  - La tabla se sacó a `TablaPagos.tsx`. Componentes nuevos: `SelectorDeMes`,
    `ResumenDelMes` y `components/ui/CampoAreaTexto`. `TarjetaKpi` acepta un
    `enlace` opcional.
  - Verificado: `pnpm build` y `pnpm lint` en verde. **Contra el backend local
    por API, 22/22**, con las cuentas `admin` y `gerencia`: el total del mes
    coincide con la suma de los pagos válidos del listado (antes y después de
    cobrar y anular); `sort=` ordena y `sort[]=` se ignora; motivo vacío y de
    301 caracteres dan 400 con `errores.motivo`; anular con uno encadenado da
    el 400 que nombra al posterior; los anulados se siguen listando; GERENCIA
    recibe 403 en `/pagos`, en la anulación y en `/dashboard/socios`. De ahí
    salió un bug del backend: **anular un pago dejaba INACTIVO a un socio
    cubierto por otro pago válido** (dentro de la transacción de `anular`, el
    recálculo no veía el pago vigente y caía en `orElse(INACTIVO)`).
    Reproducido con pases diarios y mensuales; **arreglado en el backend en
    `de3a0d8`**. No se volvió a correr la prueba desde el front después del
    arreglo.

- **2026-09-23** — **Adaptar la web a la Fase 9 del backend**, que resolvió los
  cinco pedidos B1–B5 (`api\specs\2026-09-23-fase9-pedidos-del-front.md`, §8
  "Impacto en el front"). Sin dependencias nuevas.
  - **Cobro encadenado (B2).** `preverCobro` copia la regla nueva: si el socio
    todavía tiene días pagos, el período nuevo arranca cuando terminan. El
    aviso de "se pierden N días" **se borró**, porque ya no pasa. Para un cobro
    con **fecha pasada**, el aviso dice que el vencimiento lo va a mostrar el
    comprobante: el backend encadena con lo que el socio tenía pago en esa
    fecha, y eso sale de pagos que GERENCIA no puede leer. No se adivina.
  - **Contraseña de 8 (B3)** en el `zod` del registro del socio. El login
    **no** valida largo, a propósito: las cuentas viejas con contraseña corta
    tienen que poder seguir entrando.
  - **Tarjeta de socios activos (B5, cierra W9)**, leyendo
    `GET /dashboard/socios`, con morosos e inactivos al pie. Cuelga de
    `['dashboard', 'socios']`; por eso **el alta y la baja de socios ahora
    también invalidan `['dashboard']`**: si no, el conteo quedaba viejo
    después de dar de baja a alguien.
  - B1 (zona horaria) y B4 (UTF-8) no necesitaron cambios acá. Con B1, el
    "hoy" del navegador y el del backend coinciden en el gimnasio.
  - El anulado con pago encadenado (400 nuevo) queda documentado para W12, que
    todavía no tiene pantalla.
  - `CONTRATO-API.md` quedó al día con la Fase 9.
  - Verificado: `pnpm build` y `pnpm lint` en verde.

- **2026-09-22 (segundo tramo)** — Paso 5, segunda mitad: **W10, portal del
  socio**. Sin dependencias nuevas (`date-fns` ya había entrado con W5).
  - **Dos pantallas públicas nuevas**: `/socio/ingresar` (login por email
    contra `/clientes/login`) y `/socio/registro` (canje del código de
    activación). Son otra puerta, no una pestaña del login de staff: otro
    identificador, otra cookie, otro refresh. Las dos logins se linkean entre
    sí, y el registro, al terminar, manda al login con el email ya escrito
    porque **el backend no inicia sesión al registrar**.
  - **Cada área manda a su propio login.** `RutaProtegida` redirige según el
    portal de la ruta (`RUTAS_LOGIN` en `auth/rutas.ts`), y la raíz sin sesión
    va al login del último portal usado. Antes, un socio con la sesión vencida
    caía en el login del staff.
  - **El código de activación se normaliza** (mayúsculas, sin espacios ni
    guiones) porque se dicta en persona y el backend lo busca exacto.
  - **"Repetí la contraseña"** es solo del front; no se agregó un largo mínimo
    que el backend no exige (quedó como tema para el backend).
  - **Días restantes** (`portal-socio/components/DiasRestantes.tsx`): "te
    quedan N días", "vence hoy" o "venció hace N días", en ámbar desde 5 días
    antes. Si el socio está dado de baja **no se muestra cuenta regresiva**,
    para no contradecir el estado.
  - La tarjeta del login se sacó a `components/layout/PantallaAuth.tsx`, que
    usan las tres pantallas sin sesión.
  - Verificado: `pnpm build` y `pnpm lint` en verde. Contra el backend local,
    con `curl`: el código inexistente (400 solo `mensaje`), el 400 de
    validación del registro y del login (`errores` con los mismos nombres que
    los campos del formulario), el 401 del login (`{mensaje}` sin `status`),
    el refresh de socio sin cookie (401) y el preflight de CORS del registro.
    **No se probó el camino feliz**: hace falta un código nuevo, y eso sale de
    un alta con cuenta de staff.

- **2026-09-22** — Paso 5, primera mitad: **W5, cobrar**. Dependencia nueva:
  `date-fns`, la que `STACK.md` §7 tenía prevista para este paso, y por la
  razón de §2.3 (restar fechas ISO sin el off-by-one de UTC-3).
  - **Antes de escribir se leyó el backend** y salieron tres cosas que el
    ticket no decía o decía mal: el retroactivo vencido es **201, no 400**
    (corregido en `TICKETS.md` W5); el período nuevo **no se encadena** con el
    vigente; y el vencimiento del socio es el **máximo** entre sus pagos. Las
    tres quedaron en `CONTRATO-API.md` §3, Pagos.
  - **El botón "Cobrar" está en cada fila del listado de socios**, para ADMIN
    y GERENCIA, y también sobre un inactivo (es como vuelve). No está en la
    pantalla de pagos porque GERENCIA no puede leer ningún pago.
  - **El formulario** (`features/pagos/components/FormularioCobro.tsx`)
    precarga el plan vigente del socio y el precio del plan elegido; al
    cambiar de plan, el importe pasa a su precio. `zod` avisa el pago parcial
    antes de viajar, pero el que decide es el 400 del backend, que se muestra
    tal cual.
  - **Antes de confirmar, dice qué va a pasar** (`preverCobro` en
    `pagos/schemas.ts`, con las mismas reglas del backend): hasta cuándo queda
    al día, cuántos días que ya había pagado se superponen, si el
    vencimiento no cambia, o si el período ya terminó y no lo activa.
  - **Después de cobrar, el comprobante se arma con la respuesta**, no con lo
    tipeado. Si el pago no activa al socio, lo dice y avisa que no se vuelva a
    cobrar.
  - Invalida `['socios']`, `['pagos']` y `['dashboard']`, y espera a que se
    refresquen antes de mostrar el comprobante: cuando se cierra, el listado ya
    muestra el estado nuevo.
  - Nuevo `components/ui/CampoSelect.tsx`, hermano de `CampoTexto`.
  - Verificado: `pnpm build` y `pnpm lint` en verde. **Probado a mano por el
    dueño contra el backend** el mismo día: el aviso de días superpuestos, la
    reactivación de un inactivo, el pago parcial rechazado, el retroactivo
    vencido y el cobro con la cuenta GERENCIA.

- **2026-09-19 (segundo tramo)** — Paso 3: **W6, alta / edición / baja de
  socios**. Es la primera escritura de la web. Dependencias nuevas, las que
  `STACK.md` §7 ya tenía previstas para este paso y ninguna más:
  `react-hook-form`, `zod` y `@hookform/resolvers`.
  - **Antes de escribir el formulario se leyó el backend**, no solo el contrato,
    y confirmó tres cosas: el `PUT` **ignora `email` y `contrasena` a propósito**
    (así que el front directamente no los manda), el documento se normaliza y
    necesita **6 caracteres como mínimo** sin puntos, y el duplicado es un
    **409 con el documento en el mensaje**. Las reglas de `zod` son el espejo de
    las del backend, y están como comodidad: la que manda es la del servidor.
  - **El error del servidor cae en el campo que lo causó.** El 400 de validación
    trae `errores: { campo: mensaje }` y se pinta campo por campo
    (`lib/erroresFormulario.ts`); lo que no se puede mapear —el 409, un 403— se
    muestra arriba del formulario con el texto del backend tal cual.
  - **El `codigoActivacion` tiene pantalla propia**, con el código grande,
    copiable, y un cartel que dice que se ve una sola vez. No se cierra solo: si
    se pierde, el socio no puede crearse la cuenta del portal y no hay endpoint
    para recuperarlo.
  - **La baja dice "dar de baja", no "eliminar"**, y explica que no se borra
    nada. Va por `PATCH .../estado?nuevoEstado=INACTIVO` (query param, no body),
    y no se ofrece sobre un socio que ya está inactivo.
  - Las tres mutaciones invalidan `['socios']` entero, no solo la página que
    tocaron: el alta cambia el total del padrón y la edición puede tocar una
    fila que está en otra página o en la búsqueda.
  - Los modales **se montan cuando hacen falta** en vez de esconderse con un
    flag, así el formulario nace con los datos del socio a editar y no hay un
    efecto que lo reinicie (era lo que marcaba `oxlint` con `set-state-in-effect`).
  - Verificado: `pnpm build` y `pnpm lint` en verde; contra el backend local
    levantado, el 401 sin token devuelve `{mensaje, status}` como esperaba el
    normalizador, y el preflight de CORS desde `http://localhost:5173` habilita
    `POST`, `PUT` y `PATCH` con credenciales.
  - **Probado a mano por el dueño en la UI**: el alta muestra el código y deja
    al socio inactivo, el documento repetido se rechaza, el documento de menos
    de 6 caracteres no pasa, y el F5 mantiene la sesión.
  - **Contrato verificado contra la base de pruebas** (`gym_api_local`), con
    `curl` y la cuenta de admin. Las cuatro formas coinciden exactamente con los
    tipos del front: `PaginaResponse`, `ClienteResponse`, `PlanResponse`
    (`duracion`, no `duracionDias`) y `PagoResponse`. Los tres errores que las
    pantallas tienen que mostrar salen como se esperaba:
    - 400 de regla de negocio → solo `mensaje` ("El monto abonado (1000.0) es
      menor al precio del plan..."), va arriba del formulario;
    - 400 de validación → `errores: { "planId": "El plan es obligatorio" }`, va
      pintado en el campo;
    - 409 → solo `mensaje`, con el documento adentro.
  - **La matriz de permisos también se verificó**, creando una cuenta GERENCIA
    en la base de pruebas: `/clientes` y `/planes` responden 200, y `/pagos` y
    `/dashboard/ganancias-mensuales` responden **403 con `mensaje`**, que es
    exactamente lo que `RutaProtegida` esconde y lo que `ErrorDeCarga` muestra
    aparte del resto de los errores.
  - Detalle menor del backend: los errores que salen de la cadena de Spring
    Security (401 y 403) vienen en `ISO-8859-1` y los del
    `GlobalExceptionHandler` en UTF-8. Axios usa XHR, que respeta el charset del
    header, así que en el navegador se ven bien; queda anotado porque es una
    inconsistencia y porque con el adapter `fetch` los acentos se romperían.

- **2026-09-19** — Pasos 1 y 2, sin agregar ninguna dependencia. Cierran **W1,
  W2, W3, W4 y W11**, y dejan hecha la mitad de lectura de W9 y de W10.
  - **W1** — No queda un solo `catch` con datos inventados. El interceptor ahora
    rechaza siempre con un `ErrorApi` normalizado (`lib/errores.ts`), así que la
    pantalla muestra el `mensaje` del backend y no "Request failed with status
    code 400". Los cuatro estados (cargando, vacío, error, con datos) se
    resuelven con componentes compartidos (`components/estado/Estados.tsx`), y
    el 403 se muestra distinto del resto a propósito: no es "algo salió mal",
    es que la pantalla y los permisos se desincronizaron.
  - **W11** — `LoginResponse` con sus tres formas a la vez se borró. Cada portal
    tipa su propia respuesta (`usuario` en staff, `cliente` en socio) y no hay
    ramas de compatibilidad en ningún lado.
  - **Dos principals (`STACK.md` §5)** — `Principal` es una unión discriminada
    (`staff` con rol, `socio` sin rol); `RolUsuario` con `CLIENTE` adentro ya no
    existe. Los endpoints de login/refresh/logout salen de `auth/portales.ts`
    según el principal, no de `VITE_REFRESH_ENDPOINT` (que se borró de los
    `.env`). El último portal usado se guarda en `localStorage` —el string
    `staff` o `socio`, nunca el token— para no disparar dos refresh en cada
    carga. **La sesión de un socio ya se puede restaurar.**
  - **W4** — GERENCIA entra. Las rutas son `/staff/*` y no `/admin/*`; socios y
    planes los ven los dos roles, dashboard y pagos solo ADMIN, y la navegación
    esconde lo que el rol no puede usar. `/acceso-restringido` quedó para un
    principal sin área.
  - **W2 y W3** — Los dos listados leen `PaginaResponse` con su paginador contra
    el servidor, y el buscador de socios le pega a `/clientes/buscar` en vez de
    filtrar la página que tiene a mano. El socio muestra `documento`,
    `fechaVencimiento` y `planVigente`, y los estados son los tres reales
    (`ACTIVO`, `MOROSO`, `INACTIVO`): `VENCIDO` no existe más en el código.
  - **Dashboard** — El total de socios sale de `totalElementos`. La tarjeta de
    "socios activos" **se sacó**, no se calcula mal (W9), y la de "estado del
    sistema: en línea" también, porque no la respondía nadie.
  - **Portal del socio** — Dejó de estar hardcodeado: lee su ficha de
    `GET /clientes/{id}`. **Todavía no se puede alcanzar**, porque falta el
    login de socio (W10).
  - **Estructura** — Se pasó a `features/<área>/{api,hooks,types,pages}` como
    dice `STACK.md` §3.1. Ningún componente llama a axios.
  - Verificado: `pnpm build` y `pnpm lint` en verde; el dev server quedó fijo en
    el puerto 5173 (`strictPort`), porque si Vite se corre en otro puerto el
    backend le rechaza el CORS y no funciona ni el login.

- **2026-09-18** — Se armó el SDD de este repo (`specs/`, `AGENTS.md`, los dos
  skills) y se fijó el stack. El contrato del API quedó resumido en
  `CONTRATO-API.md` para no tener que abrir el repo del backend en cada duda.
  Al escribirlo aparecieron dos cosas del código actual que no son tickets de
  pantalla sino deuda de base, y por eso son el paso 2: el front mezcla
  `CLIENTE` con los roles de staff en un solo tipo (`RolUsuario`), y el refresh
  está fijo al endpoint de `usuarios`, así que **la sesión de un socio no se
  puede restaurar nunca**.
