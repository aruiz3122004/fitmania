<div align="center">
  <img src="./public/icons/icon-512.png" alt="FITMANIA" width="110" />

  <h1>FITMANIA 💪</h1>

  <p><b>Tu Pasión. Tu Fuerza.</b></p>

  <p>Plataforma web completa para el gimnasio FITMANIA: venta de planes de membresía, tienda de suplementos/snacks/ropa, foro comunitario, sistema PQRS, panel de administración y estación de recepción con control de acceso por pase QR firmado.</p>

  <p>Aplicación construida con <b>Next.js (App Router)</b> + <b>Firebase</b> + <b>Mercado Pago</b> (única pasarela), desplegada en <b>Vercel</b>.</p>

  <p>
    <img alt="Next.js 16.4.3" src="https://img.shields.io/badge/Next.js-16.4.3-000000?logo=nextdotjs&logoColor=white" />
    <img alt="React 19" src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" />
    <img alt="Firebase 12" src="https://img.shields.io/badge/Firebase-12-FFCA28?logo=firebase&logoColor=black" />
    <img alt="Mercado Pago" src="https://img.shields.io/badge/Mercado%20Pago-Checkout%20Pro-00B1EA" />
    <img alt="TypeScript 5.7" src="https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white" />
    <img alt="Vercel" src="https://img.shields.io/badge/deploy-Vercel-000000?logo=vercel&logoColor=white" />
    <img alt="90 unit tests" src="https://img.shields.io/badge/tests-90%20unit%20%C2%B7%2019%20rules%20%C2%B7%209%20e2e-2E7D32" />
    <img alt="Live" src="https://img.shields.io/badge/status-live-2E7D32" />
  </p>
</div>

<table align="center">
  <tr>
    <td align="center"><a href="#inicio-rapido">🚀<br><b>Inicio rápido</b></a></td>
    <td align="center"><a href="#produccion">🌐<br><b>Demo</b></a></td>
    <td align="center"><a href="#arquitectura">🏗️<br><b>Arquitectura</b></a></td>
    <td align="center"><a href="#pagos">💳<br><b>Pagos</b></a></td>
    <td align="center"><a href="#admin">🛠️<br><b>Paneles</b></a></td>
    <td align="center"><a href="#pruebas">🧪<br><b>Pruebas</b></a></td>
    <td align="center"><a href="#buscar">🔎<br><b>Buscar</b></a></td>
    <td align="center"><a href="https://github.com/aruiz3122004/fitmania/wiki">📚<br><b>Wiki</b></a></td>
  </tr>
</table>

> [!IMPORTANT]
> **Producción:** <https://fitmania-seven.vercel.app> · **Salud:** [`/api/health`](https://fitmania-seven.vercel.app/api/health) · **Wiki:** [github.com/aruiz3122004/fitmania/wiki](https://github.com/aruiz3122004/fitmania/wiki)
>
> **Stripe se retiró (F1-23).** Mercado Pago Checkout Pro es la única pasarela. Las órdenes históricas de Stripe se siguen mostrando en `/compras` y en el panel.

<a name="buscar"></a>

<details open>
<summary><b>🔎 Buscador rápido</b> &nbsp;·&nbsp; palabra clave → sección (GitHub no ejecuta formularios en Markdown)</summary>

<table>
  <tr>
    <td>🔎 <b>Buscar en este README</b></td>
    <td><kbd>Ctrl</kbd> + <kbd>F</kbd> para texto libre, o usa esta tabla como índice por palabra clave. En GitHub también está el botón <b>☰</b> de esquema del archivo.</td>
  </tr>
</table>

| Palabra clave | Sección | Palabra clave | Sección |
|:--|:--|:--|:--|
| instalación, requisitos | [Inicio rápido](#inicio-rapido) | Firebase, Firestore | [Stack](#stack) |
| variables, `.env` | [Variables](#variables) | autenticación, MFA, roles | [Auth y MFA](#auth) |
| Mercado Pago, webhook | [Pagos](#pagos) | admin, recepción | [Paneles](#admin) |
| QR, pase, offline | [Planes y recepción](#recepcion) | tienda, carrito, stock | [Tienda](#tienda) |
| PQRS, foro, noticias | [Foro y PQRS](#foro-pqrs) | datos, colecciones | [Modelo de datos](#datos) |
| reglas, CSP, seguridad | [Seguridad](#seguridad) | pruebas, Playwright | [Pruebas](#pruebas) |
| deploy, Vercel, cron | [Despliegue](#despliegue) | backups, runbook | [Operación](#despliegue) |
| sandbox, demo | [Producción y demo](#produccion) | errores, diagnóstico | [FAQ de la wiki](https://github.com/aruiz3122004/fitmania/wiki/FAQ) |
| estructura, carpetas | [Estructura](#estructura) | rutas, páginas | [Rutas](#rutas) |
| scripts, claims, QR keys | [Scripts](#scripts) | deuda técnica | [Deuda](#deuda) |
| correos, Resend | [Pagos](#pagos) | Cloudinary, imágenes | [Stack](#stack) |
| Sentry, observabilidad | [Despliegue](#despliegue) | documentación | [Documentación](#documentacion) |

[🔍 Buscar en el código del repositorio](https://github.com/search?q=repo%3Aaruiz3122004%2Ffitmania&type=code) · [📖 Abrir la wiki](https://github.com/aruiz3122004/fitmania/wiki)

</details>

<a name="indice"></a>

<details open>
<summary><b>🧭 Índice interactivo</b> &nbsp;·&nbsp; pulsa para plegar y navega sin scroll infinito</summary>

| Empezar | Producto | Ingeniería | Operación |
|:--|:--|:--|:--|
| [Producción y demo](#produccion)<br>[Inicio rápido](#inicio-rapido)<br>[Descripción general](#descripcion)<br>[Stack](#stack)<br>[Wiki](https://github.com/aruiz3122004/fitmania/wiki) | [Rutas y páginas](#rutas)<br>[Tienda y carrito](#tienda)<br>[Planes, QR y recepción](#recepcion)<br>[Panel de administración](#admin)<br>[Foro y PQRS](#foro-pqrs) | [Arquitectura](#arquitectura)<br>[Autenticación y MFA](#auth)<br>[Pagos con Mercado Pago](#pagos)<br>[Modelo de datos](#datos)<br>[Reglas de seguridad](#seguridad)<br>[Estructura del proyecto](#estructura) | [Variables de entorno](#variables)<br>[Scripts](#scripts)<br>[Pruebas](#pruebas)<br>[Despliegue y operación](#despliegue)<br>[Documentación](#documentacion)<br>[Dónde tocar cada cosa](#donde-tocar)<br>[Deuda técnica](#deuda)<br>[Licencia](#licencia) |

> Las secciones largas están plegadas a propósito. Al abrir un enlace del índice, pulsa el título de la sección para expandirla.

</details>

---

<a name="produccion"></a>

<details open>
<summary><b>🌐 Producción y demo</b> &nbsp;·&nbsp; URLs, salud y modo sandbox</summary>

| Componente | URL |
|---|---|
| Sitio en producción | <https://fitmania-seven.vercel.app> |
| Health check | <https://fitmania-seven.vercel.app/api/health> |
| Repositorio | <https://github.com/aruiz3122004/fitmania> |
| Wiki | <https://github.com/aruiz3122004/fitmania/wiki> |

`GET /api/health` responde `200` si todo está bien y `503` si falla algo crítico. Devuelve el estado de `firestore`, `rateLimit`, `config`, `payments`, `email` y `cron`, sin exponer valores ni nombres de variables. Al **22-11-2026** respondió `status: "ok"` con todos los checks en verde.

**Modo sandbox:** copia aislada del sitio (otro proyecto de Firebase y otro despliegue de Vercel) para que cualquiera pruebe socio, recepción y administración sin tocar datos reales. Cada visitante recibe una cuenta temporal de 2 horas, con datos de ejemplo, pasarela simulada y buzón de correo propio. Guía completa: [`docs/sandbox.md`](./docs/sandbox.md). En local: `npm run sandbox:local` → `http://localhost:3400/sandbox`.

> [!NOTE]
> La URL del sandbox es un despliegue aparte. Si está configurado, aparece como botón **"Modo Sandbox"** en la barra del sitio real (`NEXT_PUBLIC_SANDBOX_URL`). No se inventa una URL aquí.

</details>

<p align="right"><sub><a href="#indice">⬆️ Volver al índice</a></sub></p>

---

<a name="inicio-rapido"></a>

<details open>
<summary><b>🚀 Inicio rápido</b> &nbsp;·&nbsp; clonar, instalar, configurar y arrancar</summary>

### Requisitos

| Herramienta | Versión / nota |
|---|---|
| **Node.js** | 20 o superior (el CI usa Node 24 para ejecutar TypeScript nativo en `node --test`) |
| **npm** | Incluido con Node. El proyecto usa `package-lock.json`. |
| **Java 21** | Sólo para las pruebas de reglas de Firestore y el sandbox local (emulador). |
| **Firebase CLI** | Opcional, para desplegar reglas e índices (`npx firebase ...`). |
| **Cuenta Firebase** | Proyecto `fitmania-e1748` (Auth + Firestore). |
| **Mercado Pago** | Credenciales de prueba o producción y clave del webhook. |

> **Carpeta correcta:** este README está en la raíz del repositorio, junto a `package.json`. No hay subcarpetas que atravesar.

### 1. Clonar e instalar

```bash
git clone https://github.com/aruiz3122004/fitmania.git
cd fitmania
npm install
```

### 2. Configurar `.env.local`

Copia la plantilla y completa como mínimo las variables **críticas** (`[C]` en [`./.env.example`](./.env.example)): Firebase cliente y Admin, Mercado Pago, llaves de los paneles y `FIREBASE_PRIVATE_KEY_B64`.

```bash
cp .env.example .env.local
```

En PowerShell:

```powershell
Copy-Item .env.example .env.local
```

Detalle de cada variable, dónde se consigue y cuáles son opcionales: [Variables de entorno](#variables) y [`docs/servicios.md`](./docs/servicios.md).

### 3. Arrancar

```bash
npm run dev        # → http://localhost:3000
```

Opcional: poblar el catálogo con los 12 productos base.

```bash
node init_products.js
```

### 4. Probar los paneles y el sandbox

- **Admin:** `node scripts/grant-admin.js <email>` una vez; luego cierra sesión y vuelve a entrar. Entra por el botón del menú o por `/fitministration?key=<ADMIN_GATE_KEY>`.
- **Recepción:** asigna el claim con `node scripts/manage-claims.js <email> receptionist on` y define `RECEPTION_AUTHORIZED_EMAIL`. Entra por `/fitception?key=<RECEPTION_GATE_KEY>`.
- **Sandbox local:** `npm run sandbox:local` (emuladores + Next en `http://localhost:3400/sandbox`).

### Scripts de `package.json`

| Script | Comando | Qué hace |
|---|---|---|
| Development | `npm run dev` | Next.js en modo desarrollo. |
| Build | `npm run build` | Build de producción (los errores de TypeScript bloquean). |
| Start | `npm run start` | Sirve el build. |
| Lint | `npm run lint` | ESLint. |
| Typecheck | `npm run typecheck` | `tsc --noEmit`. |
| Test | `npm test` | 90 pruebas de lógica pura. |
| Test rules | `npm run test:rules` | 19 pruebas de `firestore.rules` en el emulador. |
| Test E2E | `npm run test:e2e` | 9 pruebas de navegador con Playwright. |
| Test sandbox | `npm run test:e2e:sandbox` | 4 pruebas del recorrido sandbox. |
| Sandbox local | `npm run sandbox:local` | Emuladores + sandbox en `:3400`. |

> **Webhook local de Mercado Pago:** Mercado Pago no puede avisar a `localhost`. Sin túnel, el pago se confirma al volver a `/pago/resultado` (o en el cron). Para probar el webhook: `cloudflared tunnel --url http://localhost:3000` y poner esa URL https en `MERCADOPAGO_PUBLIC_URL` (solo `.env.local`).

</details>

<p align="right"><sub><a href="#indice">⬆️ Volver al índice</a></sub></p>

---

<a name="descripcion"></a>

<details>
<summary><b>🧭 Descripción general</b> &nbsp;·&nbsp; qué es FITMANIA y qué incluye</summary>

FITMANIA es un **monolito Next.js** que combina:

- **Sitio público**: home con hero, planes, productos y entrenadores; páginas de tienda, planes, foro, PQRS, preguntas frecuentes, entrenadores y legales.
- **Flujo comercial**: carrito de compras (zustand con persistencia en `localStorage`), checkout con **Mercado Pago Checkout Pro** (tarjeta, PSE, Efecty; moneda COP).
- **Backend**: API Routes de Next.js que usan el **Firebase Admin SDK** para operaciones privilegiadas (asignar admin, estadísticas, CRUD de productos, responder PQRS, notificaciones, archivar ventas, conciliación de pagos).
- **Panel Admin**: dashboard con resumen, usuarios, inventario, planes, PQRS, compras, pagos, asistencia, comunidad, conteos de inventario, periodos de venta, auditoría, migraciones y sistema.
- **Panel Recepción**: control de ingresos físicos con **pase QR firmado**, escaneo por cámara o entrada manual, cola sin conexión, historial, directorio de miembros, caja/POS, conteos de inventario y planilla de contingencia.
- **Comunidad**: foro con publicaciones, likes, comentarios en subcolección, imágenes, noticias y reportes.
- **Extras**: avatares estilo cómic, verificación en dos pasos por correo, notificaciones push, PWA, modo sandbox aislado y observabilidad con Sentry.

La UI usa un **estilo cómic/superhéroe** (colores rojo/azul/amarillo, bordes gruesos negros, tipografías Bangers/Epilogue/Plus Jakarta/Space Grotesk) y componentes **shadcn/ui** con Tailwind CSS v4.

</details>

<p align="right"><sub><a href="#indice">⬆️ Volver al índice</a></sub></p>

---

<a name="stack"></a>

<details>
<summary><b>🧱 Stack tecnológico</b> &nbsp;·&nbsp; versiones y piezas principales</summary>

| Capa | Tecnología |
|---|---|
| Framework | Next.js **16.4.3** (App Router, React 19) |
| Lenguaje | TypeScript 5.7 |
| Estilos | Tailwind CSS v4 + shadcn/ui (Radix UI) + `tw-animate-css` |
| Estado global | zustand 5 (carrito, sesión, UI) |
| Backend/Firebase | Firebase 12 (Auth, Firestore) |
| Admin SDK | firebase-admin 13 (autoridad para webhooks y rutas API) |
| Pagos | **Mercado Pago Checkout Pro** (tarjeta, PSE, Efecty; API HTTP sin SDK) |
| Errores | Sentry por su API HTTP (sin SDK), activo con `SENTRY_DSN` |
| Correos | Resend (API HTTP, hasta 3 reintentos, envío en segundo plano) |
| Imágenes | Cloudinary (avatares, foro y subidas firmadas) |
| QR | `@yudiel/react-qr-scanner` + `react-qr-code` + pase firmado propio |
| Rate limiting | Upstash Redis (REST) |
| Export a Excel | exceljs (ingresos de recepción) |
| Analytics | `@vercel/analytics` |
| Pruebas | `node:test`, `@firebase/rules-unit-testing`, Playwright |
| Deployment | Vercel (`.vercel`) + Firebase (proyecto `fitmania-e1748`) |

</details>

<p align="right"><sub><a href="#indice">⬆️ Volver al índice</a></sub></p>

---

<a name="arquitectura"></a>

## 🏗️ Arquitectura

```mermaid
flowchart LR
  U["Socio / visitante"] --> WEB["Next.js 16 · App Router\nVercel"]
  WEB -->|"SSR + API Routes"| PROXY["proxy.ts\nCSP con nonce · puertas · CSRF · rate limit"]
  PROXY --> API["Route Handlers\n/api/*"]
  API -->|"Admin SDK (service account)"| FS[("Firestore\nreglas + transacciones")]
  API -->|"Custom claims + sesiones"| AUTH["Firebase Auth"]
  WEB -->|"SDK web"| FS
  WEB -->|"SDK web"| AUTH
  API -->|"Checkout Pro + API"| MP["Mercado Pago"]
  MP -->|"Webhook x-signature"| API
  API -->|"API HTTP"| RESEND["Resend\ncorreos"]
  API -->|"Subidas firmadas"| CLOUD["Cloudinary"]
  API -->|"REST"| UP["Upstash Redis\nrate limit"]
  API -->|"Envelope HTTP"| SENTRY["Sentry"]
  CRON["Vercel Cron\nnotificaciones · sandbox"] --> API
```

**Decisiones clave:**

- **El servidor es la única fuente de verdad del pago.** El webhook, el regreso a `/pago/resultado` y el cron consultan Mercado Pago y aplican el resultado en una transacción idempotente. El cliente no escribe el campo `plan` en Firestore.
- **Admin SDK omite las reglas de Firestore.** Las reglas protegen el acceso del navegador; las rutas API son las que pueden escribir datos privilegiados.
- **Doble capa en los paneles.** URL oculta + llave `?key=` en el proxy + login Firebase con custom claim + cookie `HttpOnly` revocable.
- **CSP con nonce por request.** Obliga a renderizado dinámico (`force-dynamic`), por eso todas las rutas son `ƒ` (server-rendered on demand) y no hay ISR/caché.
- **Sandbox aislado por diseño.** Otro proyecto de Firebase, otra base de Vercel, pasarela simulada y un doble seguro (`NEXT_PUBLIC_SANDBOX_MODE` + `SANDBOX_FIREBASE_PROJECT_ID`) que impide reiniciar datos reales por error.

<p align="right"><sub><a href="#indice">⬆️ Volver al índice</a></sub></p>

---

<a name="estructura"></a>

<details>
<summary><b>🗂️ Estructura del proyecto</b> &nbsp;·&nbsp; mapa de carpetas y responsabilidades</summary>

```text
fitmania/
├── app/                              # App Router de Next.js
│   ├── layout.tsx                    # Layout raíz: fuentes, AuthProvider, Analytics
│   ├── page.tsx                      # Home: Hero, Planes, Productos, Entrenadores, Footer
│   ├── api/                          # Route Handlers (backend)
│   │   ├── admin/                    # users, products, orders, payments, pqrs, planes,
│   │   │                             # attendance, inventory-counts, migrations, export…
│   │   ├── auth/                     # verify + MFA por correo
│   │   ├── payments/                 # checkout, status, mercadopago/webhook
│   │   ├── recepcion/                # login, entry-log, members, scan, pos, cash-close…
│   │   ├── me/                       # perfil, compras, consentimientos, push, pase QR
│   │   ├── forum/                    # posts y reportes
│   │   ├── sandbox/                  # start, pay, end
│   │   ├── cron/                     # notifications + sandbox
│   │   ├── public/                   # noticias públicas
│   │   ├── security/                 # rate limit y bloqueos
│   │   ├── uploads/sign/             # firma de subidas a Cloudinary
│   │   └── health/                   # estado de dependencias
│   ├── carrito/ compras/ perfil/     # carrito, historial y cuenta
│   ├── planes/ tienda/ foro/ pqrs/   # páginas públicas
│   ├── pago/                         # checkout + resultado + sandbox
│   ├── fitministration/              # panel admin (oculto)
│   ├── fitception/                   # panel recepción (oculto)
│   ├── sandbox/ offline/             # landing sandbox + fallback PWA
│   ├── planilla-ingresos/            # contingencia en papel
│   ├── preguntas-frecuentes/         # FAQ
│   ├── legal/                        # términos, privacidad, cookies
│   ├── registro/ login/ entrenadores/
│   └── globals.css
├── components/
│   ├── admin/                        # tabs, modales, campana, auditoría, sistema
│   ├── auth/                         # MFA gate + banner de verificación
│   ├── home/ layout/ profile/        # hero, topbar, footer, pase, privacidad, push
│   ├── recepcion/                    # login, historial, miembros, caja, inventario
│   ├── sandbox/                      # barra, landing, buzón
│   ├── legal/ seo/ pwa/ ui/          # FAQ, JSON-LD, service worker, cómic UI
├── lib/
│   ├── firebase.ts                   # SDK web
│   ├── firebase-admin.ts             # Admin SDK lazy
│   ├── auth-helpers.ts               # verifyAdminRequest / verifyReceptionRequest
│   ├── payments/                     # pricing, mercadopago, fulfillment, transitions, reconcile
│   ├── sandbox/                      # seed + server + cliente
│   ├── mfa*.ts                       # verificación en dos pasos por correo
│   ├── access-token*.ts              # pase QR firmado (HMAC)
│   ├── offline-entries.ts            # cola de ingresos sin conexión
│   ├── plan-math.ts plan-theme.ts    # reglas y tema por plan
│   ├── rate-limit-*.ts               # rate limit cliente/servidor
│   ├── audit-*.ts                    # auditoría y diff
│   ├── env.ts                        # validación de variables
│   └── store.ts utils.ts …           # zustand y utilidades
├── tests/                            # node:test + reglas + Playwright
│   ├── *.test.mts                    # 90 pruebas de lógica
│   ├── rules/firestore-rules.test.mjs# 19 pruebas de reglas
│   ├── e2e/publico.spec.ts           # 9 pruebas E2E
│   └── e2e-sandbox/sandbox.spec.ts   # 4 pruebas sandbox
├── tools/                            # generate-qr-keys, load-test, optimize-images
├── scripts/                          # bootstrap, claims, diagnósticos, sandbox
├── docs/                             # runbook, sandbox, schema, servicios, staging…
├── public/                           # iconos, imágenes, productos y avatares
├── firestore.rules                   # reglas de seguridad
├── firestore.indexes.json            # índices compuestos
├── firebase.json / .firebaserc       # proyecto fitmania-e1748
├── proxy.ts                          # CSP, puertas, CSRF, rate limit (Next 16)
├── instrumentation.ts                # validación de entorno + Sentry
├── vercel.json                       # crons diarios
├── playwright*.config.ts             # configuración E2E
└── next.config.mjs                   # imágenes sin optimizar, dev origins
```

> **Nota:** el proyecto es un solo repositorio; este `readme.md` está en la raíz, junto a `package.json`.

</details>

<p align="right"><sub><a href="#indice">⬆️ Volver al índice</a></sub></p>

---

<a name="rutas"></a>

<details>
<summary><b>🗺️ Rutas y páginas</b> &nbsp;·&nbsp; mapa de URLs públicas y paneles ocultos</summary>

| Ruta | Archivo | Descripción |
|---|---|---|
| `/` | `app/page.tsx` | Home: Hero + Planes + Productos + Entrenadores. |
| `/registro` | `app/registro/page.tsx` | Crear cuenta (email/password, username, género, avatar). |
| `/login` | `app/login/page.tsx` | Iniciar sesión + recuperar contraseña. |
| `/planes` | `app/planes/page.tsx` | Planes de membresía. |
| `/tienda` | `app/tienda/page.tsx` | Catálogo de productos (suplementos, snacks, ropa). |
| `/carrito` | `app/carrito/page.tsx` | Carrito → redirige a `/pago`. |
| `/pago` | `app/pago/page.tsx` | Checkout con Mercado Pago (`/pago?planId=…` o carrito). |
| `/pago/resultado` | `app/pago/resultado/page.tsx` | Resultado según `redirect_status`; concilia el pago. |
| `/pago/sandbox` | `app/pago/sandbox/page.tsx` | Pasarela simulada del modo sandbox. |
| `/foro` | `app/foro/page.tsx` | Foro: noticias + posts con likes/comentarios. |
| `/pqrs` | `app/pqrs/page.tsx` | Peticiones, quejas, reclamos y sugerencias. |
| `/entrenadores` | `app/entrenadores/page.tsx` | Equipo de entrenadores. |
| `/perfil` | `app/perfil/page.tsx` | Datos, avatar, acompañante, pase QR, MFA, push y privacidad. |
| `/compras` | `app/compras/page.tsx` | Historial de compras (Mercado Pago y órdenes históricas). |
| `/preguntas-frecuentes` | `app/preguntas-frecuentes/page.tsx` | FAQ de la plataforma. |
| `/planilla-ingresos` | `app/planilla-ingresos/page.tsx` | Planilla imprimible para contingencia sin internet. |
| `/offline` | `app/offline/page.tsx` | Fallback PWA sin conexión. |
| `/legal/terminos` | `app/legal/terminos/page.tsx` | Términos y condiciones. |
| `/legal/privacidad` | `app/legal/privacidad/page.tsx` | Política de privacidad (Ley 1581). |
| `/legal/cookies` | `app/legal/cookies/page.tsx` | Política de cookies. |
| `/sandbox` | `app/sandbox/page.tsx` | Landing del modo sandbox (entrar / salir). |
| `/fitministration` | `app/fitministration/page.tsx` | Panel admin — **oculto** (`?key=` o botón por rol + claim `admin`). |
| `/fitception` | `app/fitception/page.tsx` | Estación de recepción — **oculta** (`?key=` o botón por rol + claim `receptionist`). |

La navegación pública se define en [`components/layout/topbar.tsx`](./components/layout/topbar.tsx) (`navLinks`: Inicio, Tienda, Planes, Foro, Entrenadores, PQRS) y se comparte con `Footer` en todas las páginas.

</details>

<p align="right"><sub><a href="#indice">⬆️ Volver al índice</a></sub></p>

---

<a name="auth"></a>

<details>
<summary><b>🔐 Autenticación, roles y MFA</b> &nbsp;·&nbsp; registro, sesión, claims y doble factor</summary>

### Registro (`/registro`)

1. El usuario llena el formulario (username, género, email, password y elige un avatar de cómic).
2. Se crea la cuenta con `createUserWithEmailAndPassword(auth, email, password)` (Firebase Auth).
3. Se crea el documento `users/{uid}` en Firestore con `setDoc`:

   ```js
   { username, gender, avatar, photoURL /* URL del avatar resuelta */, email, ... }
   ```

4. `AuthProvider` ([`app/context/AuthContext.tsx`](./app/context/AuthContext.tsx)) escucha `onAuthStateChanged` y, al detectar el usuario, el `Topbar` carga los datos de `users/{uid}` y **sincroniza el store de zustand** (`useAuthStore`, persistido en `localStorage` con la clave `fitmania-auth`).

### Inicio de sesión (`/login`)

- `signInWithEmailAndPassword` → redirige a `/`.
- Incluye recuperación de contraseña (`sendPasswordResetEmail`).
- Banner de verificación de correo y gate global de MFA ([`components/auth/mfa-gate.tsx`](./components/auth/mfa-gate.tsx)).
- Cierre de sesión por inactividad ([`lib/use-idle-logout.ts`](./lib/use-idle-logout.ts)).

### Verificación en dos pasos por correo (opcional, todas las cuentas)

Cualquier cuenta (socio, recepción o admin) puede activarla en **`/perfil` → Verificación en dos pasos**. Firebase Auth solo ofrece SMS y TOTP como segundo factor, así que el código por correo es propio ([`lib/mfa.ts`](./lib/mfa.ts), [`lib/mfa-server.ts`](./lib/mfa-server.ts), `/api/auth/mfa`):

1. **Activar:** el correo debe estar verificado. Se envía un código de 6 dígitos (vence en 10 min, 5 intentos, reenvío cada 60 s) y al confirmarlo se muestran **8 códigos de recuperación** de un solo uso.
2. **Iniciar sesión:** tras la contraseña se abre la ventana de verificación. El servidor marca como verificada **esa sesión** (el `auth_time` del token). Hasta 10 sesiones verificadas, para varios dispositivos.
3. **Dónde se exige:** en las APIs del usuario (`verifyUserRequest` y las rutas de pago, foto y foro), en los logins de los paneles y en las **reglas de Firestore** (`mfaOk()`). Cerrar la ventana no la salta.
4. **Desactivar:** desde `/perfil`, con un código enviado al correo.
- El código **no** va en copia al admin ni en el asunto (el asunto queda en `email_events`).
- El TOTP de Firebase que ya existía para el admin sigue funcionando: una sesión iniciada con TOTP cuenta como verificada. Con `ADMIN_REQUIRE_MFA=true` el admin necesita uno de los dos.
- **Requisito:** dominio verificado en Resend. En modo de pruebas el código solo llega al correo dueño de la cuenta de Resend.

### Sesión y estado

- El estado de sesión se mantiene en **dos lugares**:
  - `AuthContext` (React context) con el usuario de Firebase.
  - `useAuthStore` (zustand + persistencia) con el perfil enriquecido (`username`, `avatar`, `plan`, etc.) — es el que usan carrito, perfil, PQRS y demás.
- El logout limpia el usuario del store y de Firebase Auth.
- La cuenta se puede eliminar desde `/api/me` (`DELETE`), con borrado de datos y auditoría.

### Roles

- **Usuario normal**: creado en Auth + documento `users/{uid}`.
- **Admin**: usuario con el **custom claim** `{ admin: true }` en Firebase Auth. Bootstrap: `node scripts/grant-admin.js <email>`.
- **Recepcionista**: usuario con el **custom claim** `{ receptionist: true }` (gestionado con `node scripts/manage-claims.js <email> receptionist on`; ya no se auto-otorga en el login, T-16).

> Los dos paneles internos son URLs **invisibles** (`/fitministration` y `/fitception`); no aparecen en el menú público y exigen primero la llave `?key=` (ver [Paneles](#admin)). Las cuentas con rol además ven un **botón de acceso directo** en el menú de su cuenta y en **`/perfil`** ([`lib/panel-access.ts`](./lib/panel-access.ts)): reutiliza la sesión de Firebase ya activa e intercambia el ID token fresco por la cookie del panel en el servidor (sin llave ni re-login; el servidor re-valida el claim).

</details>

<p align="right"><sub><a href="#indice">⬆️ Volver al índice</a></sub></p>

---

<a name="pagos"></a>

<details>
<summary><b>💳 Pagos con Mercado Pago</b> &nbsp;·&nbsp; Checkout Pro, webhook, conciliación y correos</summary>

### 6.0 Mercado Pago (única pasarela, F1-18 a F1-22)

1. `/pago?planId=…` o `/pago` con el carrito → **`POST /api/payments/checkout`** con el ID token. El servidor calcula el monto ([`lib/payments/pricing.ts`](./lib/payments/pricing.ts)), guarda `payments/{fm_uuid}` en `pending` con la foto del checkout (ítems, precios, días) y devuelve la URL de Checkout Pro.
2. Mercado Pago avisa a **`POST /api/payments/mercadopago/webhook`**. Con `MERCADOPAGO_WEBHOOK_SECRET` se exige la firma `x-signature` (el proxy conserva el `x-request-id` original en `x-upstream-request-id`). El estado se lee siempre de la API con el access token.
   - Solo se procesan los avisos `?type=payment`. Los `merchant_order` y los del formato antiguo IPN (`?topic=`, cuya firma no se puede verificar) reciben 200 sin procesarse; el mismo pago llega firmado como `type=payment`.
   - La clave del webhook debe ser de **la misma aplicación del access token**. Con la de otra aplicación, la simulación del panel valida pero todos los pagos reales dan 401 "Firma inválida" (comprobado el 24-10 con Checkout Pro real).
3. [`lib/payments/fulfillment.ts`](./lib/payments/fulfillment.ts) aplica el resultado en **una transacción** (decisiones en [`lib/payments/transitions.ts`](./lib/payments/transitions.ts), con pruebas):
   - aprobado → activa el plan (`days` del plan) o descuenta el stock, crea `orders/{ref}`, `inventory_movements` y la notificación; guarda `stockApplied`;
   - rechazado → `rejected` y correo; un reintento dentro del mismo checkout puede aprobarse después;
   - reembolso / contracargo → descuenta los días o repone **solo** las unidades que salieron;
   - monto o moneda distintos → `amount_mismatch` y alerta al admin, sin efecto;
   - sobreventa → reembolso parcial automático (F1-20).
4. **Conciliación** ([`lib/payments/reconcile.ts`](./lib/payments/reconcile.ts)): al volver a `/pago/resultado` y en el cron diario (pendientes con más de 1 h, hasta 200 por ejecución con un presupuesto de 25 s; un checkout sin pagos en Mercado Pago vence a las 24 h, y si se paga después igual se aprueba).
   - Al volver, `/pago/resultado` consulta `GET /api/payments/status` durante unos 15 s (reintenta cada 3 s mientras siga pendiente) y muestra **pago exitoso**, **rechazado** (con "Intentar nuevamente"), **en proceso** (PSE o Efecty) o **pago no completado** si el cliente salió de Mercado Pago sin pagar (vuelve con `payment_id=null`; [`lib/payments/return-state.ts`](./lib/payments/return-state.ts)).
   - Si Mercado Pago no responde, se informa el estado guardado y el webhook o el cron lo completan.
   - Un checkout abandonado no cobra nada, no envía correos y no aparece en `/compras`.
5. El admin ve los pagos pendientes, rechazados, con monto alterado, vencidos y reembolsos en la pestaña **Pagos**, y puede conciliar uno a mano.
6. El socio ve su historial en **`/compras`** (`GET /api/me/purchases`): pagos de Mercado Pago y órdenes históricas, con estado, reembolsos, medio de pago y número de transacción.
7. Sin `MERCADOPAGO_ACCESS_TOKEN`, el checkout responde "no disponible" (503) y `/api/health` marca `payments: false` (crítico).

**Pruebas locales:** `MERCADOPAGO_PUBLIC_URL` = URL https de un túnel (`cloudflared tunnel --url http://localhost:3000`) para el retorno automático y el webhook. `MERCADOPAGO_API_URL` (solo desarrollo) apunta a un simulador de la API para probar escenarios sin navegador. Ninguna de las dos se define en Vercel.

### 6.1 Correos del pago

El correo de confirmación del plan o el recibo de la tienda lo envía el servidor al aprobarse el pago (nunca el cliente), **en segundo plano** con `after()` (`maxDuration = 30` en el webhook). [`services/mail.ts`](./services/mail.ts) llama a la **API HTTP de Resend** con timeout de 15 s y **hasta 3 reintentos** con backoff (solo en `429`/`5xx`/error de red), con logs `[mail]`. Cada correo lleva una **copia oculta (BCC)** al admin, salvo los códigos de verificación en dos pasos.

### 6.2 Pruebas de pago

Con las credenciales de prueba de Mercado Pago y un **comprador de prueba** (Tus integraciones → Cuentas de prueba). El comprador no debe tener abierta la sesión del vendedor: Checkout Pro desactiva el botón de pagar sin mostrar error.

> **Stripe se retiró (F1-23).** Stripe no ofrece cuentas a comercios de Colombia. Las órdenes antiguas de Stripe que existan en `orders` se siguen mostrando en `/compras` y en el panel.

</details>

<p align="right"><sub><a href="#indice">⬆️ Volver al índice</a></sub></p>

---

<a name="tienda"></a>

<details>
<summary><b>🛒 Tienda, carrito y stock</b> &nbsp;·&nbsp; catálogo en vivo, persistencia y sobreventa</summary>

### Catálogo ([`components/home/productos.tsx`](./components/home/productos.tsx) y `/tienda`)

- Los productos se leen **en vivo** de Firestore (`collection('products')` con `orderBy('created_at','desc')` + `onSnapshot`), con categorías: `suplementos`, `snacks`, `ropa` (y más iconos: `entrenamiento`, `ofertas`, `salud`, `energia`, `premiun`).
- Cada tarjeta muestra imagen, precio COP, badge, colores/tallas (ropa) y estado **AGOTADO** si `stock <= 0`.
- "Agregar al carrito" → `useCartStore.addItem` (con color/talla para ropa; combinación por `id+color+talla`; si ya existe, incrementa cantidad).

### Carrito (`/carrito`)

- Lista ítems con cantidad editable, total en COP y vaciar carrito.
- "Pagar" → `router.push('/pago?concepto=Compra Fitmania&monto=${total}')`.
- Persistencia: zustand `persist` con clave `fitmania-cart` (versión 2, con migración que repinta `imagen_url` de las rutas correctas en `public/Imagenes/...`).

### Stock e inventario

- El stock **solo se descuenta en el webhook** (transacción sobre Firestore), no en el cliente — así no se puede "reservar" stock falsamente.
- Cada movimiento queda en `inventory_movements` (`sale`, `manual_adjustment`, `count_adjustment`) con `before`, `after`, `delta` y actor.
- La campana del admin genera avisos `low_stock` y `purchase`; recepción puede reportar **conteos de inventario** (`inventory_counts`) y el admin aprobarlos o rechazarlos.
- Si hay sobreventa, el sistema reembolsa las unidades faltantes y avisa con "ACCIÓN REQUERIDA" si el reembolso falla.

</details>

<p align="right"><sub><a href="#indice">⬆️ Volver al índice</a></sub></p>

---

<a name="recepcion"></a>

<details>
<summary><b>🎟️ Planes, pase QR y recepción</b> &nbsp;·&nbsp; acceso firmado, offline, caja y contingencia</summary>

### Pase de acceso QR

- Cada socio tiene un **pase firmado** (HMAC) con vigencia de 24 h, disponible en `/perfil` ([`components/profile/access-pass.tsx`](./components/profile/access-pass.tsx), [`lib/access-token.ts`](./lib/access-token.ts)).
- Recepción valida la firma **localmente** (sin conexión) con `NEXT_PUBLIC_QR_PUBLIC_KEY`. Con `QR_REQUIRE_SIGNED=true` se rechazan los QR antiguos que sólo contenían el UID.
- Las llaves se generan con `node tools/generate-qr-keys.mjs` (un par distinto por entorno).
- Rotar `QR_SIGNING_PRIVATE_KEY` invalida los pases guardados de 24 h.

### Acceso al panel de recepción (`/fitception`)

1. **Puerta de llave**: el proxy exige `?key=<RECEPTION_GATE_KEY>` (o cookie `fitmania_reception_gate` válida por 1 hora, o una sesión de recepción ya iniciada). Sin esto responde **404**.
2. **Login real**: `signInWithEmailAndPassword` de Firebase y luego `POST /api/recepcion/login` exige que el correo coincida con **`RECEPTION_AUTHORIZED_EMAIL`** (si no está definida, responde 500) **y** que la cuenta tenga el claim `receptionist: true`.
3. **Acceso directo (1 clic)**: las cuentas con rol ven un botón en el menú de su cuenta y en `/perfil`; reutiliza la sesión de Firebase y el servidor re-valida claim y correo.

La sesión vive en la cookie `HttpOnly` `fitmania_reception_session` (1 h, revocable).

### Dashboard de recepción

- **Escáner QR** con cámara (`@yudiel/react-qr-scanner`) o **entrada manual** (documento/correo). También hay un simulador para probar sin cámara.
- **Ficha del miembro**: foto/avatar, nombre, email, alta, estado de membresía (VIGENTE / VENCIDO / Visitante), últimas compras y últimos ingresos.
- **Autorizar ingreso**: crea `entry_logs/{id}` (y su copia `checkIns/{entryId}`), actualiza `daily_stats/{YYYY-MM-DD}` en transacción y muestra confirmación.
- **Directorio**: miembros con plan vigente, nombre del plan y acompañante (`plan.acompanante`).
- **Cola sin conexión**: si se cae internet, los ingresos quedan en una cola persistente (`lib/offline-entries.ts`) y se sincronizan al volver. No cerrar el navegador con pendientes.
- **Caja / POS** (`/api/recepcion/pos`, `cash-close`) e **inventario** (`/api/recepcion/inventory`).
- **Planilla de contingencia**: `/planilla-ingresos` imprimible; al volver la red se cargan las filas con su hora real (máximo 7 días atrás).

### Planes

- `planes/{id}` define `days`, `price`, `features`, `featured`, `ribbon`, `icon`.
- Al aprobarse un pago tipo plan, el servidor activa `users/{uid}.plan` con `inicio`, `expira`, `dias_total` y acompañante opcional.
- El tema visual del plan (`lib/plan-theme.ts`) colorea el pase y el perfil.

</details>

<p align="right"><sub><a href="#indice">⬆️ Volver al índice</a></sub></p>

---

<a name="admin"></a>

<details>
<summary><b>🛠️ Panel de administración</b> &nbsp;·&nbsp; acceso, pestañas, notificaciones y migraciones</summary>

### Acceso (`/fitministration`)

El panel vive en una URL **oculta** y protegida en dos capas ([`components/admin/admin-login-form.tsx`](./components/admin/admin-login-form.tsx)):

1. **Puerta de llave**: al visitar `/fitministration` el proxy ([`proxy.ts`](./proxy.ts)) exige `?key=<ADMIN_GATE_KEY>` (o una cookie `fitmania_admin_gate` válida por 1 hora, o una sesión admin ya iniciada). Sin esto responde **404**. El formulario limpia la llave de la barra de direcciones tras entrar.
2. **Login real**: `signInWithEmailAndPassword` de Firebase, y luego `POST /api/admin/login` re-verifica en el servidor que el usuario tenga el **custom claim `admin: true`** y, si está definida, que el correo coincida con `ADMIN_AUTHORIZED_EMAIL`.
3. **Acceso directo (1 clic)**: las cuentas con rol `admin` ven un botón en el menú de su cuenta y en `/perfil` ([`lib/panel-access.ts`](./lib/panel-access.ts)). Reutiliza la sesión de Firebase enviando el ID token fresco a `POST /api/admin/login`, que crea la cookie y redirige al panel.

Si pasa ambas capas, el servidor crea una **cookie `HttpOnly`** (`fitmania_session`, 1 h) que las rutas `/api/admin/*` re-validan con `verifyAdminRequest`.

> ¿Cómo hago que mi cuenta sea admin (primera vez)? `node scripts/grant-admin.js <email>` desde la carpeta del proyecto (lee `.env.local` y asigna `{ admin: true }`). Luego cierra sesión y vuelve a entrar para que Firebase emita un token con el claim.

### Dashboard ([`app/fitministration/page.tsx`](./app/fitministration/page.tsx))

Pestañas:

- **Resumen (overview)**: estadísticas, usuarios, montos en COP y exportación **CSV/JSON**.
- **Usuarios (users)**: combina Firebase Auth (`listUsers`) con Firestore; edita plan, otorga/quita admin, congela y elimina (Auth **y** Firestore).
- **Inventario (inventory)**: CRUD de productos, importación, ajustes y conteos reportados por recepción.
- **Planes (planes)**: CRUD de planes y días de duración.
- **PQRS**: listado, detalle y respuesta con `POST /api/admin/pqrs/respond` → correo + `estado: 'resuelto'`.
- **Compras (orders)**: últimas 500 (excluye archivadas), archivado en lote y periodos de venta.
- **Pagos**: pendientes, rechazados, monto alterado, vencidos y reembolsos; conciliación manual.
- **Asistencia**: ingresos por día, hora y miembro; exportación a Excel.
- **Comunidad**: posts, reportes y noticias.
- **Auditoría**: `audit_logs` inmutables con actor, cambios antes → después y `requestId`.
- **Sistema**: migraciones (`lib/migrations.ts`), estado de crons, retención y diagnóstico.

### Notificaciones (campana)

`GET /api/admin/notifications` hace **auto-generación** de avisos:

- Planes que vencen en **≤5 días** (`plan_expiry`, "vence en 5 días").
- Planes que vencen **≤1 día** (`plan_expiry`, "vence mañana").
- ID único por día (`plan5_{uid}_{fecha}`) para no duplicar.
- Además lee notificaciones existentes (`low_stock`, `purchase`) y las **marca como leídas** (`PATCH`) o **limpia las leídas** (`DELETE`).
- Al hacer clic lleva a la pestaña correspondiente.

Todas las rutas admin re-validan la sesión con `verifyAdminRequest` (cookie `HttpOnly` + claim `admin`). Cada acción queda en `audit_logs` con el actor (`actorUid`) y los cambios antes → después (F1-26).

</details>

<p align="right"><sub><a href="#indice">⬆️ Volver al índice</a></sub></p>

---

<a name="foro-pqrs"></a>

<details>
<summary><b>💬 Foro comunitario y PQRS</b> &nbsp;·&nbsp; posts, comentarios, noticias y tickets</summary>

### Foro (`/foro`)

- **Noticias** en la colección `news` (secciones con imágenes locales `/images/gym1.jpg`, etc.) y administración desde el panel.
- **Posts** en `posts`, en tiempo real con `onSnapshot`:
  - Crear post (texto + imagen opcional) — `addDoc` a `posts`.
  - **Likes**: `likes` es un array de UIDs; se actualiza con `arrayUnion`/`arrayRemove` → `toggleLike`.
  - **Comentarios**: subcolección `posts/{id}/comments/{id}` (migración 001), con edición y borrado por autor/admin.
  - **Reportar**: `addDoc` a `reportes`; el admin los revisa en la pestaña Comunidad.
  - Posts premium según `autor_plan_tier` y límite de frecuencia (`lib/forum-rate.ts`).
- Las reglas de Firestore restringen la creación (autor_id == auth.uid, campos requeridos) y las actualizaciones solo a los campos permitidos (ver [Seguridad](#seguridad)).

### PQRS (`/pqrs`)

- Selección de tipo: **Petición**, **Queja**, **Reclamo**, **Sugerencia**.
- Requiere sesión; envía con `addDoc` a `pqrs`:

  ```js
  { tipo, mensaje, userId, userName, userEmail, fecha, hora, createdAt: serverTimestamp(), status: 'pending' }
  ```

- El **admin** responde desde el panel → correo automático + `estado: 'resuelto'` + `respuesta_admin` + `fecha_respuesta`.
- Los correos salen con las plantillas de [`services/mail.ts`](./services/mail.ts) (`sendPqrsReplyEmail`, etc.).

</details>

<p align="right"><sub><a href="#indice">⬆️ Volver al índice</a></sub></p>

---

<a name="datos"></a>

<details>
<summary><b>🗄️ Modelo de datos en Firestore</b> &nbsp;·&nbsp; colecciones, escritores y campos clave</summary>

Proyecto Firebase: **`fitmania-e1748`** ([`.firebaserc`](./.firebaserc)). El esquema canónico y las convenciones están en [`docs/schema.md`](./docs/schema.md).

| Colección | Documento | Campos principales | Escritores |
|---|---|---|---|
| `users` | `{uid}` (UID de Auth) | `username`, `email`, `gender`, `avatar`, `photoURL`, `peso`, `altura`, `plan` (`{nombre, planId, precio, dias_total, inicio, expira, acompanante?}`), `lastEntryAt` | Servidor (alta, plan); el dueño solo perfil |
| `planes` | `{id}` | `name`, `description`, `price` (COP), `days`, `features[]`, `featured`, `ribbon`, `icon` | Admin (vía API) |
| `products` | `{id}` (slug) | `nombre`, `descripcion`, `precio`, `categoria`, `imagen_url`, `stock`, `lowStockThreshold`, `colores`, `tallas`, `badge`, `created_at` | Admin; webhook descuenta stock |
| `orders` | `{ref}` (`fm_…`) | `uid`, `customerName`, `customerEmail`, `type`, `concepto`, `items[]`, `total`, `banco`, `gateway`, `paymentId`, `fecha`, `status`, `refund?`, `archived?` | Webhook / Admin SDK |
| `payments` | `{ref}` (`fm_uuid`) | `uid`, `type`, `planId`, `concept`, `amount`, `dias`, `items[]`, `status`, `mpPaymentId`, `method`, `stockApplied?`, `createdAt`, `approvedAt` | Solo servidor |
| `payment_events` | `mp_{id}_{estado}` | Bitácora de cada estado recibido de Mercado Pago | Solo servidor |
| `mfa_state` | `{uid}` | `enabled`, `sessions` (`auth_time` verificados), `recoveryHashes` | Servidor |
| `mfa_challenges` | `{uid}` | Código pendiente (hash con sal), vence en 10 min, 5 intentos | Servidor |
| `public_profiles` | `{uid}` | `username`, `photoURL`, `avatar` (lo que se ve en el foro) | Servidor; lectura pública |
| `posts` | `{auto}` | `autor_id`, `autor_username`, `autor_avatar`, `autor_is_premium`, `contenido`, `imagen_url`, `likes[]`, `created_at` | Usuario autenticado |
| `posts/{id}/comments` | `{auto}` | `autor_id`, `autor_username`, `contenido`, `created_at`, `edited_at?` | Autor del comentario |
| `pqrs` | `{auto}` | `tipo`, `mensaje`, `userId`, `userName`, `userEmail`, `fecha`, `hora`, `status`, `respuesta_admin?` | Usuario / Admin |
| `entry_logs` | `{auto}` | `userId`, `userName`, `hasPlanActivo`, `planNombre`, `timestamp`, `date`, `source` (`qr`/`manual`/`offline`), `authorizedBy` | Servidor (recepción) |
| `checkIns` | `{entryId}` | Copia resumida del ingreso | Servidor |
| `daily_stats` | `{YYYY-MM-DD}` | `visits`, `uniqueMembers`, `withPlan`, `withoutPlan`, `byHour`, `updatedAt` | Servidor (transacción) |
| `inventory_counts` | `{auto}` | `productId`, `counted`, `systemStock`, `difference`, `status`, `reportedBy` | Recepción / Admin |
| `inventory_movements` | `{auto}` | `productId`, `type`, `before`, `after`, `delta`, `actorEmail` | Servidor |
| `notifications` | `{auto}` / `plan5_{uid}_{fecha}` | `tipo` (`low_stock`, `purchase`, `plan_expiry`), `mensaje`, `leido`, `fecha` | Admin SDK |
| `reportes` | `{auto}` | Reportes de posts del foro | Usuario autenticado |
| `audit_logs` | `{auto}` | Actor, acción, cambios antes → después, `requestId` | Servidor (inmutable) |
| `consents` | `{uid}_{tipo}` | `type` (`terms`/`privacy`/`sensitive_data`), `granted`, `version`, `ip`, `createdAt` | Servidor |
| `news` | `{auto}` | `titulo`, `descripcion`, `imagen_url`, `published`, `publishAt` | Admin |
| `_migrations` | `{id}` | Registro de migraciones aplicadas | Servidor |
| `system/health` | — | Lectura de prueba de `/api/health` | Servidor |

> El webhook y las rutas API escriben con **Firebase Admin SDK**, que **omite las reglas de seguridad**. Las reglas protegen el acceso del navegador.

</details>

<p align="right"><sub><a href="#indice">⬆️ Volver al índice</a></sub></p>

---

<a name="seguridad"></a>

<details>
<summary><b>🛡️ Reglas de seguridad</b> &nbsp;·&nbsp; Firestore, CSP, puertas y rate limiting</summary>

### Firestore ([`firestore.rules`](./firestore.rules), `rules_version '2'`)

- Funciones auxiliares: `isSignedIn()`, `isAdmin()` (`request.auth.token.admin == true`), `isReceptionist()` (`request.auth.token.receptionist == true`), `mfaOk()`.
- **`users/{uid}`**: read/update solo el dueño o admin; create del dueño; **delete prohibido** (el borrado se hace vía Admin SDK). El campo `plan` solo lo escribe el servidor.
- **`posts`**: read público; create autenticado con `autor_id == auth.uid` y campos obligatorios; update solo de `likes`; delete por autor o admin. Los comentarios viven en subcolección con sus propias reglas.
- **`pqrs`**: read quien la creó o admin; create autenticado (`userId == auth.uid`); update/delete solo admin.
- **`logs` / `audit_logs`**: read solo admin; create autenticado/servidor; **update/delete prohibidos**.
- **`products`**: read público; write solo admin.
- **`orders`**: read el dueño (`uid`) o admin; **write solo admin** → solo el webhook (Admin SDK) o un admin crean órdenes.
- **`payments`, `payment_events`, `mfa_state`, `mfa_challenges`**: sin lectura ni escritura desde el cliente; solo servidor.
- **`notifications`, `entry_logs`, `daily_stats`, `inventory_*`**: lectura admin; escritura servidor.
- **`consents`**: create del dueño; lectura servidor/admin.

### Storage

Firebase Storage **no se usa** y su configuración fue eliminada (`storage.rules`, bloque `storage` de `firebase.json`, `getStorage`/`storage` en `lib/firebase.ts`). El deploy de reglas es solo `firebase deploy --only firestore:rules`.

> Todas las imágenes (avatares, foro) se suben a **Cloudinary** ([`services/cloudinary.ts`](./services/cloudinary.ts), preset `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET`) y la URL se guarda en `users/{uid}.photoURL` / `posts/{id}`. Las subidas firmadas pasan por `/api/uploads/sign`.

### Cabeceras y perímetro (T-17)

- [`proxy.ts`](./proxy.ts) aplica **CSP con nonce por request**, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy` y HSTS (solo producción).
- En **producción** `script-src` usa `'self' 'nonce-…' 'strict-dynamic'` (sin `'unsafe-inline'`/`'unsafe-eval'`); en **desarrollo** se mantienen para el HMR. `style-src` conserva `'unsafe-inline'`.
- El nonce exige **renderizado dinámico**: `app/layout.tsx` exporta `dynamic = 'force-dynamic'`, por lo que todas las rutas son `ƒ`.
- **Puertas invisibles**: `/fitministration` y `/fitception` devuelven 404 sin llave o sesión válida.
- **Rate limiting** con Upstash Redis y bloqueo escalonado; los paneles son *fail-closed* si Redis no responde.
- **Sesiones**: cookies `HttpOnly` de Firebase (`createSessionCookie` + `verifySessionCookie(..., checkRevoked)`), revocables, 1 h.
- **App Check** opcional con reCAPTCHA Enterprise (`NEXT_PUBLIC_RECAPTCHA_ENTERPRISE_SITE_KEY`).

</details>

<p align="right"><sub><a href="#indice">⬆️ Volver al índice</a></sub></p>

---

<a name="variables"></a>

<details>
<summary><b>🔑 Variables de entorno</b> &nbsp;·&nbsp; críticas, recomendadas y obsoletas</summary>

Archivo: **`.env.local`** en la raíz del proyecto (¡nunca subir a Git!). La plantilla comentada, con dónde se consigue cada valor, está en [`./.env.example`](./.env.example). Staging y respaldos: [`docs/staging-y-respaldos.md`](./docs/staging-y-respaldos.md). Nombres usados por el código:

```env
# Firebase (cliente - browser)  [C] = crítica · [R] = recomendada
NEXT_PUBLIC_FIREBASE_API_KEY=            # [C]
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=         # [C]
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=
NEXT_PUBLIC_FIREBASE_VAPID_KEY=          # [R] push
NEXT_PUBLIC_RECAPTCHA_ENTERPRISE_SITE_KEY= # [R] App Check

# Firebase Admin (server - cuenta de servicio)
FIREBASE_PROJECT_ID=                     # [C]
FIREBASE_CLIENT_EMAIL=                   # [C]
FIREBASE_PRIVATE_KEY_B64=                # [C] PEM en base64 (o FIREBASE_PRIVATE_KEY con \n)

# Mercado Pago (Tus integraciones → credenciales y Webhooks)
MERCADOPAGO_ACCESS_TOKEN=                # [C] de prueba o producción (APP_USR-...)
MERCADOPAGO_WEBHOOK_SECRET=              # [C] de la MISMA aplicación del access token
# Solo desarrollo, nunca en producción:
# MERCADOPAGO_PUBLIC_URL=https://<túnel>
# MERCADOPAGO_API_URL=http://localhost:4010

# Paneles ocultos y roles
ADMIN_GATE_KEY=                          # [C] secreto largo aleatorio
RECEPTION_GATE_KEY=                      # [C] distinto del anterior
ADMIN_AUTHORIZED_EMAIL=
RECEPTION_AUTHORIZED_EMAIL=              # obligatorio para /fitception
ADMIN_REQUIRE_MFA=true                   # exige TOTP o código por correo al admin
INTERNAL_MIDDLEWARE_SECRET=              # [R]
CRON_SECRET=                             # [R] Vercel lo envía al cron diario

# Correos (Resend)
RESEND_API_KEY=                          # [R]
MAIL_FROM="Fitmania <no-reply@tudominio.com>"
ADMIN_COPY_EMAIL=                        # BCC de recibos (no en códigos MFA)

# Rate limiting (Upstash Redis)
UPSTASH_REDIS_REST_URL=                  # [R]
UPSTASH_REDIS_REST_TOKEN=                # [R]

# Imágenes (Cloudinary)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=
CLOUDINARY_API_KEY=                      # [R]
CLOUDINARY_API_SECRET=                   # [R]

# Pase QR firmado (node tools/generate-qr-keys.mjs)
QR_SIGNING_PRIVATE_KEY=                  # [R]
NEXT_PUBLIC_QR_PUBLIC_KEY=               # [R]
QR_REQUIRE_SIGNED=true

# Sitio y observabilidad
NEXT_PUBLIC_SITE_URL=https://tudominio.com # [R]
SENTRY_DSN=                              # [R]

# Modo sandbox
NEXT_PUBLIC_SANDBOX_URL=                 # sitio real: URL del despliegue sandbox
# NEXT_PUBLIC_SANDBOX_MODE=true          # despliegue sandbox
# NEXT_PUBLIC_MAIN_SITE_URL=https://tudominio.com
# SANDBOX_FIREBASE_PROJECT_ID=fitmania-sandbox
```

La clave privada de Firebase suele traer `\n` literales: [`lib/firebase-admin.ts`](./lib/firebase-admin.ts) los convierte en saltos reales y quita comillas para evitar el error *"Invalid PEM formatted message"*. El formato recomendado es `FIREBASE_PRIVATE_KEY_B64`.

> **Variables obsoletas (eliminar):** `GMAIL_USER`, `GMAIL_APP_PASSWORD` (reemplazadas por Resend) y todas las de Stripe (`NEXT_PUBLIC_STRIPE_PUBLIC_KEY`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_WEBHOOK_SECRET_PRODUCTION`): la pasarela se retiró. En Vercel deben replicarse **todas** las de este bloque (más `UPSTASH_*` si se usa el rate limiting). Tras editar variables en Vercel hay que **re-desplegar**.

</details>

<p align="right"><sub><a href="#indice">⬆️ Volver al índice</a></sub></p>

---

<a name="scripts"></a>

<details>
<summary><b>🧰 Scripts y datos de prueba</b> &nbsp;·&nbsp; bootstrap, claims, diagnósticos y sandbox</summary>

| Script | Qué hace |
|---|---|
| `init_products.js` (raíz, solo local, no versionado) | Pobla `products` con los 12 productos base leyendo credenciales de `.env.local`. |
| [`scripts/grant-admin.js`](./scripts/grant-admin.js) | **Bootstrap del panel admin**: asigna el custom claim `admin:true` a un email/UID. Se usa una sola vez. Fusiona con los claims existentes. |
| [`scripts/manage-claims.js`](./scripts/manage-claims.js) | **Gestión de roles**: otorga/retira `admin` y `receptionist`. Al retirar un rol revoca los refresh tokens. |
| `scripts/simulate_sale.js` (solo local, no versionado) | Simula una venta completa con el Admin SDK. ⚠️ Tiene ruta fija al JSON de la cuenta de servicio; ajustarla o migrarla a `.env.local`. |
| [`scripts/verify-mail.mjs`](./scripts/verify-mail.mjs) | Diagnóstico de Resend. Sin flags valida la API key y lista dominios; con `--send [--to=<correo>]` envía una prueba. |
| [`scripts/check-product.mjs`](./scripts/check-product.mjs) | Lista productos con su `precio`/`stock` (diagnóstico `precio` vs `price`). |
| [`scripts/check-orders.mjs`](./scripts/check-orders.mjs) | Lista las últimas órdenes y el stock actual. |
| [`scripts/check-plan-days.mjs`](./scripts/check-plan-days.mjs) | Verifica que los planes tengan `days` válidos. |
| [`scripts/clean-test-data.mjs`](./scripts/clean-test-data.mjs) | Borra datos de prueba. Sin flags solo muestra qué borraría. `--scope=fake` o `--scope=prelaunch`; borrar exige `--apply --project=<id>`. |
| [`scripts/sandbox-local.mjs`](./scripts/sandbox-local.mjs) | Levanta emuladores + Next para el sandbox en `:3400`. |
| [`scripts/e2e-sandbox.mjs`](./scripts/e2e-sandbox.mjs) | Prepara y ejecuta las 4 pruebas E2E del sandbox. |
| [`tools/generate-qr-keys.mjs`](./tools/generate-qr-keys.mjs) | Genera el par de llaves del pase QR firmado. |
| [`tools/optimize-images.mjs`](./tools/optimize-images.mjs) | Optimiza las imágenes de `public/`. |
| [`tools/load-test.js`](./tools/load-test.js) | Prueba de carga. |

> **Sí se versionan:** `scripts/` y `tools/` están en el repositorio. La única excepción es `scripts/simulate_sale.js` (escribe ventas falsas en la base real) y `init_products.js`, que están en `.gitignore`. Para desplegar reglas: `firebase deploy --only firestore:rules` (proyecto `fitmania-e1748`). Firebase Storage no se usa y fue eliminado.

</details>

<p align="right"><sub><a href="#indice">⬆️ Volver al índice</a></sub></p>

---

<a name="pruebas"></a>

<details>
<summary><b>🧪 Pruebas</b> &nbsp;·&nbsp; 90 unitarias, 19 de reglas, 9 E2E y 4 de sandbox</summary>

Todo se puede probar en local (`npm run dev` → `http://localhost:3000`). Mantén la terminal del servidor a la vista: los logs de correo (`[mail]`, `[webhook]`) salen ahí.

### Pruebas automáticas (también corren en la CI)

| Comando | Qué cubre | Requisitos |
|---|---|---|
| `npm test` | **90 pruebas** de lógica pura: transiciones de pago, planes, pase QR, verificación en dos pasos, marco por plan, cola sin conexión, límite del foro, datos del sandbox. | Ninguno |
| `npm run test:rules` | **19 pruebas** de `firestore.rules` en el emulador (proyecto `demo-`, nunca el real). | Java 21 |
| `npm run test:e2e` | **9 pruebas** de navegador en escritorio y móvil: preguntas frecuentes, avisos legales, paneles ocultos, CSP. | `npm run build` antes; en local `PW_CHANNEL=msedge` usa el Edge instalado |
| `npm run test:e2e:sandbox` | **4 pruebas** del modo sandbox de punta a punta (entrar, comprar con la pasarela simulada, abrir los paneles, salir y borrar). | Java 21; compila aparte en `.next-sandbox` |
| `npm run lint` · `npm run typecheck` | Estilo y tipos. | Ninguno |

La CI ([`.github/workflows/security-audit.yml`](./.github/workflows/security-audit.yml)) ejecuta `npm ci`, `typecheck`, `test`, `test:rules`, `lint`, `build` y `npm audit` en cada push/PR a `main`, y semanalmente.

### Acceso directo por rol (botón, sin llave)

1. Login en `/login` con la cuenta admin → el menú de cuenta y `/perfil` muestran el botón rojo **"Panel de Administración"**. Clic → llegas a `/fitministration` ya dentro.
2. Repetir con la cuenta de recepción → botón verde **"Panel de Recepción"** → llegas a `/fitception` ya dentro.
3. Con un usuario normal (sin claim) **no aparece ningún botón** ni en el menú ni en `/perfil`.
4. En incógnito y sin sesión, `/fitception` y `/fitministration` responden **404**.

> Si el botón no aparece, cierra sesión del sitio y vuelve a entrar (el token en caché puede no traer el claim todavía).

### Correos (Resend)

1. Como usuario normal, crea una **PQRS** en `/pqrs` con un correo cuya bandeja puedas revisar.
2. Como admin, responde ese ticket desde la pestaña **PQRS** del panel.
3. En la terminal debe salir `[mail] Enviado a <correo> (id: ..., intento 1/3)` y el correo debe llegar (revisar también **spam**).
4. Requisitos: `RESEND_API_KEY` configurada y `MAIL_FROM` de un **dominio verificado** (DNS).
5. Diagnóstico rápido: `node scripts/verify-mail.mjs` valida la API key y lista los dominios; `node scripts/verify-mail.mjs --send [--to=<correo>]` envía una prueba.

> ⚠️ **Modo test de Resend (sin dominio verificado):** el servidor **solo entrega a `andreselgameroscuro@gmail.com`** (dueño de la cuenta). Enviar a cualquier otro correo responde **403** (definitivo, sin reintentos) y la UI **no falla**: en PQRS el ticket ya quedó resuelto en Firestore y en compras la orden ya quedó creada. Además, al usar `onboarding@resend.dev`, Gmail suele mandarlo a **Spam**. Para enviar a clientes y llegar a Inbox → verificar dominio (SPF/DKIM/DMARC) y cambiar `MAIL_FROM`.

### Pago completo + correo (avanzado)

1. Credenciales de **prueba** de Mercado Pago en `.env.local` y un túnel (`MERCADOPAGO_PUBLIC_URL`) con el webhook configurado en *Tus integraciones → Webhooks* (evento *Pagos*, clave de la misma aplicación).
2. Compra en `/pago` con el **comprador de prueba** (sin la sesión del vendedor abierta).
3. Verifica: `[mp-webhook] … approved` en la terminal, orden y stock en Firestore, `[mail] Enviado...` y el pago en la pestaña **Pagos** del admin.
4. Para inspeccionar Firestore: `node scripts/check-orders.mjs` (últimas órdenes y stock).

### Modo sandbox

Copia del sitio para que cualquiera pruebe todo (socio, recepción y administración) con datos de ejemplo, sin tocar la aplicación real. Es otro despliegue del mismo código conectado a otro proyecto de Firebase; cada visitante recibe una cuenta temporal de 2 horas que se borra al salir. Configuración paso a paso en [`docs/sandbox.md`](./docs/sandbox.md).

</details>

<p align="right"><sub><a href="#indice">⬆️ Volver al índice</a></sub></p>

---

<a name="despliegue"></a>

<details>
<summary><b>🚢 Despliegue y operación</b> &nbsp;·&nbsp; Vercel, reglas, migraciones, health y runbook</summary>

### Configuración de Next.js ([`next.config.mjs`](./next.config.mjs))

```js
{ poweredByHeader: false, allowedDevOrigins: ['*.trycloudflare.com'], images: { unoptimized: true } }
```

- Los errores de TS **sí bloquean** el build (`ignoreBuildErrors` ya no está).
- Las imágenes se sirven sin optimización (necesario para las rutas locales de `public/Imagenes/...`).

### Confirmación del pago

La única fuente de verdad es el servidor: el webhook de Mercado Pago, el regreso a `/pago/resultado` y el cron consultan el pago a la API de Mercado Pago y lo aplican en una transacción idempotente. El cliente **no escribe** el campo `plan` en Firestore (T-06).

### Seguridad del admin

- Acceso en dos capas: **puerta de llave** (`?key=ADMIN_GATE_KEY` en el proxy) + **login Firebase** que exige el custom claim `admin:true` (y `ADMIN_AUTHORIZED_EMAIL` si está definida).
- El **botón de acceso directo** no agrega confianza nueva: reutiliza el ID token de la sesión ya activa y el servidor **re-valida el claim** en `POST /api/admin/login` antes de crear la cookie.
- La sesión usa **session cookies de Firebase** (`createSessionCookie` + `verifySessionCookie(..., checkRevoked)`) → revocables (T-15). La cookie es `HttpOnly` `fitmania_session` (1 h).
- **Todas** las rutas `/api/admin/*` re-validan la sesión con `verifyAdminRequest`.
- Las reglas de Firestore bloquean cualquier intento de escritura no admin en `products`, `orders` y `notifications`.

### Seguridad de recepción

- Doble capa: **puerta de llave** (`?key=RECEPTION_GATE_KEY`) + **login Firebase** que exige que el correo coincida con `RECEPTION_AUTHORIZED_EMAIL` **y** que la cuenta tenga el claim `receptionist:true`.
- El claim `receptionist` **ya no se auto-otorga** en el login (T-16): se gestiona centralmente (panel admin o `node scripts/manage-claims.js <email> receptionist on`). Al retirarlo se revocan las sesiones.
- La sesión vive en la cookie `HttpOnly` `fitmania_reception_session` (1 h, revocable).

### Notificaciones programadas (T-18)

- La generación de avisos de "plan por vencer" vive en [`lib/notifications.ts`](./lib/notifications.ts) y la dispara **Vercel Cron** ([`vercel.json`](./vercel.json), diario `0 12 * * *` → `/api/cron/notifications`).
- El cron del sandbox (`/api/cron/sandbox`, `0 8 * * *`) restaura los datos de ejemplo si no hay nadie dentro.
- Las rutas exigen `Authorization: Bearer $CRON_SECRET` (401 si falta).

### Despliegue

- La app vive desplegada en **Vercel** (`.vercel`, proyecto `fitmania`): producción en **https://fitmania-seven.vercel.app**. Cada push a `main` despliega solo y cada PR genera un preview.
- Firebase (Auth + Firestore y sus reglas) en el proyecto **`fitmania-e1748`**.
- Para nuevos entornos, configurar las variables de [Variables](#variables) en el dashboard de Vercel.
- **Orden obligatorio:** primero el código (merge a `main`) y, apenas quede *Ready*, `npx firebase deploy --only firestore:rules,firestore:indexes --project fitmania-e1748`. Las reglas actuales cierran escrituras que usaba el código anterior.
- Después del deploy, ejecutar las migraciones pendientes en el panel admin → Sistema (primero "Simular").
- **Checklist de salida:** [`docs/checklist-salida.md`](./docs/checklist-salida.md). Runbook de contingencias: [`docs/runbook.md`](./docs/runbook.md). Staging y backups: [`docs/staging-y-respaldos.md`](./docs/staging-y-respaldos.md).

### Health y observabilidad

- `GET /api/health` revisa Firestore, rate limit, configuración, pagos, correo y cron; responde `200`/`503` sin exponer secretos.
- Sentry se activa con `SENTRY_DSN` y recibe errores de UI y servidor con `requestId` ([`lib/sentry.ts`](./lib/sentry.ts), [`instrumentation.ts`](./instrumentation.ts)).
- `audit_logs` registra acciones privilegiadas; los logs de correo y webhook salen en la terminal de Vercel.

</details>

<p align="right"><sub><a href="#indice">⬆️ Volver al índice</a></sub></p>

---

<a name="documentacion"></a>

## 📚 Documentación

| Documento | Contenido |
|---|---|
| [Wiki de FITMANIA](https://github.com/aruiz3122004/fitmania/wiki) | Portal navegable: guía rápida, arquitectura, pagos, paneles, operación y FAQ. |
| [`docs/runbook.md`](./docs/runbook.md) | Contingencias: caídas de Vercel/Firebase/internet, pagos, backups y rotación de credenciales. |
| [`docs/sandbox.md`](./docs/sandbox.md) | Modo sandbox: aislamiento, datos de ejemplo, despliegue y límites. |
| [`docs/schema.md`](./docs/schema.md) | Esquema canónico de Firestore, campos y convenciones. |
| [`docs/servicios.md`](./docs/servicios.md) | Inventario de servicios, dueños, planes, límites y variables. |
| [`docs/staging-y-respaldos.md`](./docs/staging-y-respaldos.md) | Staging, backups, PITR y simulacro de restauración. |
| [`docs/checklist-salida.md`](./docs/checklist-salida.md) | Checklist de salida a producción y bloqueantes. |
| [`docs/arquitectura.html`](./docs/arquitectura.html) | Arquitectura visual interactiva. |
| [`fitmania_architecture.md`](./fitmania_architecture.md) | Documento histórico de arquitectura (parcial: aún menciona Stripe). |
| [`PLAN_DE_MEJORA.md`](./PLAN_DE_MEJORA.md) · [`TAREAS_DE_MEJORA.md`](./TAREAS_DE_MEJORA.md) | Plan y tareas de mejora por fases. |
| [`mapa-de-desarrollo.md`](./mapa-de-desarrollo.md) · [`tareas-seguridad.md`](./tareas-seguridad.md) | Mapa de desarrollo y estado de tareas de seguridad. |

---

<a name="donde-tocar"></a>

<details>
<summary><b>📍 Dónde tocar cada cosa</b> &nbsp;·&nbsp; guía rápida de archivos por tipo de cambio</summary>

| Si quieres cambiar… | Ve a |
|---|---|
| Una pantalla o texto público | `app/<ruta>/page.tsx` |
| Un componente reutilizable (topbar, cards, modales) | `components/` |
| Una llamada al backend o un tipo compartido | `lib/` + `app/api/` |
| Reglas de negocio de pagos | `lib/payments/` |
| Webhook de Mercado Pago | `app/api/payments/mercadopago/webhook/route.ts` |
| Precios, planes y duración | `lib/payments/pricing.ts` · `lib/plan-math.ts` |
| Autenticación, MFA y roles | `lib/auth-helpers.ts` · `lib/mfa*.ts` · `app/api/auth/` |
| Pase QR firmado | `lib/access-token*.ts` · `components/profile/access-pass.tsx` |
| Cola sin conexión de recepción | `lib/offline-entries.ts` · `components/recepcion/` |
| Panel admin y pestañas | `app/fitministration/` · `components/admin/` |
| Panel recepción | `app/fitception/` · `components/recepcion/` |
| Foro, PQRS y noticias | `app/foro/` · `app/pqrs/` · `app/api/forum/` |
| Reglas de Firestore | `firestore.rules` |
| Variables de entorno requeridas | `lib/env.ts` · `.env.example` |
| Correos transaccionales | `services/mail.ts` |
| Sandbox | `lib/sandbox/` · `components/sandbox/` · `docs/sandbox.md` |
| CSP, puertas y rate limit | `proxy.ts` |
| Migraciones de datos | `lib/migrations.ts` + panel admin → Sistema |
| Pruebas | `tests/` |
| Deploy, cron y health | `vercel.json` · `app/api/health/` · `docs/runbook.md` |

</details>

<p align="right"><sub><a href="#indice">⬆️ Volver al índice</a></sub></p>

---

<a name="deuda"></a>

<details>
<summary><b>⚠️ Deuda técnica conocida</b> &nbsp;·&nbsp; puntos asumidos y pendientes</summary>

Puntos asumidos conscientemente o pendientes de cerrar. **Ninguno bloquea el funcionamiento actual**, pero conviene resolverlos por orden de impacto.

| # | Deuda | Impacto | Acción sugerida |
|---|---|---|---|
| 1 | **Resend en modo test** — sin dominio verificado solo entrega a `andreselgameroscuro@gmail.com` y suele caer en Spam | 🔴 Alto | Verificar dominio (SPF/DKIM/DMARC) y cambiar `MAIL_FROM` a `no-reply@tudominio`. |
| 2 | ~~Stripe en modo test~~ — **cerrado**: Stripe se retiró (F1-23) | ✅ | — |
| 3 | ~~Webhook de Stripe con lógica duplicada~~ — **cerrado**: Mercado Pago es la única pasarela | ✅ | — |
| 4 | **Campo `precio` vs `price`**: productos usan `precio`, planes usan `price`; el código lee `precio ?? price` como parche | 🟡 Medio | Unificar a un único nombre de campo (migración + código). |
| 5 | **ESLint**: ~250 avisos (`any`, reglas del React Compiler) | 🟢 Bajo | Bajar los avisos de a poco; no rompen la CI. |
| 6 | **`force-dynamic` global + CSP con nonce** → todas las rutas son dinámicas (ƒ), sin caché/ISR | 🟡 Medio | El nonce obliga a SSR; evaluar ISR/caché si se prioriza rendimiento sobre la CSP estricta. |
| 7 | **Imágenes sin optimizar** (`images.unoptimized: true`) | 🟢 Bajo | Necesario por las rutas locales de `public/Imagenes/...`; migrar a Cloudinary/optimizador. |
| 8 | ~~Carpeta `scripts/` sin versionar~~ — **corregido**: `scripts/` y `tools/` se versionan; solo `simulate_sale.js` e `init_products.js` quedan fuera | ✅ | — |
| 9 | **`scripts/simulate_sale.js` con ruta fija** al JSON de la cuenta de servicio | 🟢 Bajo | Migrarlo a leer credenciales de `.env.local`. |
| 10 | **Vulnerabilidades moderadas** en la cadena de `firebase-admin` y `exceljs`; 0 altas y 0 críticas tras Next 16.4.3 | 🟢 Bajo | Requieren versiones mayores (`firebase-admin` 14, `exceljs` 3.4 → revisar compatibilidad). La CI falla ante **altas**. |
| 11 | **Rotación de credenciales no realizada** (decisión D-1): la contención fue purgar el historial de git (T-03) | 🟡 Medio | Si el repo estuvo público, quien lo clonó conserva copias. Ante actividad rara → rotar esa clave puntual. |
| 12 | ~~`STRIPE_WEBHOOK_SECRET` local vs producción~~ — **cerrado** (Stripe retirado) | ✅ | — |
| 13 | **Datos de prueba en Firestore** — órdenes `sim_*`, `pi_mock_*`, `pi_lowstock_*` | 🟢 Bajo | Limpiar colecciones de prueba antes de salir a producción real (`scripts/clean-test-data.mjs`). |
| 14 | **Archivos auxiliares de diagnóstico** en la raíz (`deep_diag.js`, `fix_env.js`, `tmp_check_key.js`, `tmp_fix_key.js`), gitignored | 🟢 Bajo | Eliminarlos cuando ya no se usen. |
| 15 | **Entorno de staging y backups** — hoy pruebas y producción comparten `fitmania-e1748` | 🔴 Alto | Crear staging aparte y activar backups/PITR (`docs/staging-y-respaldos.md`). |
| 16 | **Facturación electrónica DIAN** — pendiente de proveedor autorizado | 🟡 Medio | Definir proveedor o concepto del contador (`docs/checklist-salida.md`). |

> El detalle ampliado y el estado por tarea de seguridad están en [`tareas-seguridad.md`](./tareas-seguridad.md) y [`docs/checklist-salida.md`](./docs/checklist-salida.md).

</details>

<p align="right"><sub><a href="#indice">⬆️ Volver al índice</a></sub></p>

---

<a name="licencia"></a>

## 📄 Licencia y contacto

Sistema interno del gimnasio FITMANIA. Para dudas o reportes usa la sección **PQRS** integrada en la plataforma o contacta a la administración en el punto físico.

---

<table align="center">
  <tr>
    <td align="center"><a href="#indice">🧭<br><b>Índice</b></a></td>
    <td align="center"><a href="#inicio-rapido">🚀<br><b>Empezar</b></a></td>
    <td align="center"><a href="#arquitectura">🏗️<br><b>Arquitectura</b></a></td>
    <td align="center"><a href="#pagos">💳<br><b>Pagos</b></a></td>
    <td align="center"><a href="#despliegue">🚢<br><b>Despliegue</b></a></td>
    <td align="center"><a href="https://github.com/aruiz3122004/fitmania/wiki">📚<br><b>Wiki</b></a></td>
  </tr>
</table>

<p align="center"><sub>FITMANIA © 2026 · Tu Pasión. Tu Fuerza.</sub></p>
