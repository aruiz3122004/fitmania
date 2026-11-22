# 🏗️ Arquitectura

Cómo está construido FITMANIA, qué decide cada capa y dónde vive cada cosa.

<table>
  <tr>
    <td><a href="Home">🏠 Inicio</a></td>
    <td><a href="Arquitectura#capas-y-flujo">🔀 Capas y flujo</a></td>
    <td><a href="Arquitectura#autenticacion-y-roles">🔐 Auth y roles</a></td>
    <td><a href="Arquitectura#modelo-de-datos">🗄️ Datos</a></td>
    <td><a href="Arquitectura#seguridad">🛡️ Seguridad</a></td>
    <td><a href="Arquitectura#estructura">🗂️ Estructura</a></td>
  </tr>
</table>

---

## 🧱 Stack

| Capa | Tecnología |
|---|---|
| Framework | Next.js **16.4.3** (App Router, React 19) |
| Lenguaje | TypeScript 5.7 |
| Estilos | Tailwind CSS v4 + shadcn/ui (Radix UI) |
| Estado global | zustand 5 (carrito, sesión, UI) |
| Datos | Firebase 12 (Auth, Firestore) + firebase-admin 13 |
| Pagos | Mercado Pago Checkout Pro (API HTTP, sin SDK) |
| Correos | Resend (API HTTP, 3 reintentos) |
| Imágenes | Cloudinary (subidas firmadas) |
| Rate limiting | Upstash Redis (REST) |
| Errores | Sentry (API HTTP, sin SDK) |
| QR | `@yudiel/react-qr-scanner` + `react-qr-code` + pase HMAC propio |
| Deploy | Vercel + Firebase (`fitmania-e1748`) |

---

<a name="capas-y-flujo"></a>

## 🔀 Capas y flujo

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

- **El servidor es la única fuente de verdad del pago.** El webhook, el regreso a `/pago/resultado` y el cron consultan Mercado Pago y aplican el resultado en una transacción idempotente. El cliente **no escribe** el campo `plan`.
- **El Admin SDK omite las reglas de Firestore.** Las reglas protegen el navegador; las rutas API son las que pueden escribir datos privilegiados.
- **Doble capa en los paneles.** URL oculta + llave `?key=` en el proxy + login Firebase con custom claim + cookie `HttpOnly` revocable.
- **CSP con nonce por request.** Obliga a renderizado dinámico (`force-dynamic`); por eso todas las rutas son `ƒ` y no hay ISR/caché.
- **Sandbox aislado por diseño.** Otro proyecto de Firebase, otro despliegue, pasarela simulada y un doble seguro (`NEXT_PUBLIC_SANDBOX_MODE` + `SANDBOX_FIREBASE_PROJECT_ID`) que impide reiniciar datos reales por error.

---

<a name="autenticacion-y-roles"></a>

## 🔐 Autenticación y roles

### Registro e inicio de sesión

1. `/registro` crea la cuenta con `createUserWithEmailAndPassword` y el documento `users/{uid}`.
2. `AuthProvider` escucha `onAuthStateChanged` y sincroniza `useAuthStore` (zustand + `localStorage`, clave `fitmania-auth`).
3. `/login` usa `signInWithEmailAndPassword`; incluye recuperación de contraseña y cierre por inactividad.

### Verificación en dos pasos por correo (MFA)

Firebase Auth sólo ofrece SMS y TOTP, así que el código por correo es propio (`lib/mfa.ts`, `lib/mfa-server.ts`, `/api/auth/mfa`).

<details>
<summary><b>Cómo funciona el MFA</b></summary>

1. **Activar:** el correo debe estar verificado. Se envía un código de 6 dígitos (vence en 10 min, 5 intentos, reenvío cada 60 s). Al confirmarlo se muestran **8 códigos de recuperación** de un solo uso.
2. **Iniciar sesión:** tras la contraseña se abre la ventana de verificación. El servidor marca como verificada **esa sesión** (`auth_time` del token). Hasta 10 sesiones verificadas.
3. **Dónde se exige:** APIs del usuario, rutas de pago, foto y foro, logins de los paneles y **reglas de Firestore** (`mfaOk()`). Cerrar la ventana no la salta.
4. **Desactivar:** desde `/perfil`, con un código enviado al correo.
5. El TOTP de Firebase del admin sigue funcionando. Con `ADMIN_REQUIRE_MFA=true` el admin necesita uno de los dos.

</details>

### Roles

| Rol | Cómo se identifica | Acceso |
|---|---|---|
| Socio | Cuenta de Firebase + `users/{uid}` | Sitio público, tienda, foro, PQRS, perfil |
| Admin | Custom claim `{ admin: true }` | `/fitministration` |
| Recepcionista | Custom claim `{ receptionist: true }` + `RECEPTION_AUTHORIZED_EMAIL` | `/fitception` |

Los claims se gestionan con `scripts/grant-admin.js` y `scripts/manage-claims.js`. Ya **no se auto-otorgan** en el login (T-16).

---

<a name="modelo-de-datos"></a>

## 🗄️ Modelo de datos

Proyecto Firebase: **`fitmania-e1748`**. Esquema canónico en [`docs/schema.md`](https://github.com/aruiz3122004/fitmania/blob/main/docs/schema.md).

<details open>
<summary><b>Colecciones principales</b></summary>

| Colección | Documento | Campos clave | Escribe |
|---|---|---|---|
| `users` | `{uid}` | `username`, `email`, `avatar`, `photoURL`, `plan` (`{nombre, planId, dias_total, inicio, expira, acompanante?}`) | Servidor (alta y plan); el dueño sólo su perfil |
| `planes` | `{id}` | `name`, `price`, `days`, `features[]`, `featured` | Admin vía API |
| `products` | `{id}` (slug) | `nombre`, `precio`, `categoria`, `imagen_url`, `stock`, `lowStockThreshold`, `colores`, `tallas` | Admin; el webhook descuenta stock |
| `orders` | `{ref}` (`fm_…`) | `uid`, `items[]`, `total`, `gateway`, `paymentId`, `status`, `refund?` | Webhook / Admin SDK |
| `payments` | `{ref}` (`fm_uuid`) | `uid`, `type`, `planId`, `amount`, `dias`, `items[]`, `status`, `mpPaymentId`, `stockApplied?` | Sólo servidor |
| `payment_events` | `mp_{id}_{estado}` | Bitácora de estados de Mercado Pago | Sólo servidor |
| `mfa_state` / `mfa_challenges` | `{uid}` | Sesiones verificadas, hashes de códigos y recuperación | Servidor |
| `public_profiles` | `{uid}` | `username`, `photoURL`, `avatar` (lo visible en el foro) | Servidor; lectura pública |
| `posts` | `{auto}` | `autor_id`, `contenido`, `imagen_url`, `likes[]`, `created_at` | Usuario autenticado |
| `posts/{id}/comments` | `{auto}` | `autor_id`, `contenido`, `created_at`, `edited_at?` | Autor |
| `pqrs` | `{auto}` | `tipo`, `mensaje`, `userId`, `status`, `respuesta_admin?` | Usuario / Admin |
| `entry_logs` | `{auto}` | `userId`, `hasPlanActivo`, `timestamp`, `source` (`qr`/`manual`/`offline`) | Servidor (recepción) |
| `checkIns` | `{entryId}` | Copia resumida del ingreso | Servidor |
| `daily_stats` | `{YYYY-MM-DD}` | `visits`, `uniqueMembers`, `byHour` | Servidor (transacción) |
| `inventory_counts` | `{auto}` | `productId`, `counted`, `systemStock`, `difference`, `status` | Recepción / Admin |
| `inventory_movements` | `{auto}` | `productId`, `type`, `before`, `after`, `delta` | Servidor |
| `notifications` | `{auto}` / `plan5_{uid}_{fecha}` | `tipo` (`low_stock`, `purchase`, `plan_expiry`), `leido` | Admin SDK |
| `audit_logs` | `{auto}` | Actor, acción, cambios antes → después, `requestId` | Servidor (inmutable) |
| `consents` | `{uid}_{tipo}` | `terms` / `privacy` / `sensitive_data`, versión, IP | Servidor |
| `news` | `{auto}` | `titulo`, `descripcion`, `imagen_url`, `published`, `publishAt` | Admin |
| `_migrations` | `{id}` | Migraciones aplicadas | Servidor |

</details>

**Convenciones:**

- Fechas como `Timestamp` de Firestore.
- Claves de día `YYYY-MM-DD` en zona `America/Bogota` (`lib/datetime.ts`).
- "Servidor" = Admin SDK desde `/api/*` (ignora las reglas). "Cliente" = SDK web (sujeto a `firestore.rules`).

---

<a name="seguridad"></a>

## 🛡️ Seguridad

<details open>
<summary><b>Reglas de Firestore</b></summary>

- `users/{uid}`: lectura/edición del dueño o admin; **delete prohibido** (se hace con Admin SDK). El campo `plan` sólo lo escribe el servidor.
- `posts`: lectura pública; creación autenticada con `autor_id == auth.uid`; update sólo de `likes`; delete del autor o admin.
- `pqrs`: lectura del creador o admin; creación autenticada; update/delete sólo admin.
- `logs` / `audit_logs`: lectura sólo admin; **update/delete prohibidos**.
- `products`: lectura pública; escritura sólo admin.
- `orders`: lectura del dueño o admin; **escritura sólo admin**.
- `payments`, `payment_events`, `mfa_state`, `mfa_challenges`: sin acceso desde el cliente.
- `notifications`, `entry_logs`, `daily_stats`, `inventory_*`: lectura admin; escritura del servidor.

</details>

<details>
<summary><b>Perímetro, CSP y sesiones</b></summary>

- `proxy.ts` aplica **CSP con nonce por request**, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy` y HSTS (sólo producción).
- En producción `script-src` usa `'self' 'nonce-…' 'strict-dynamic'`; en desarrollo se permite HMR.
- El nonce exige `dynamic = 'force-dynamic'` en `app/layout.tsx`.
- **Puertas invisibles:** `/fitministration` y `/fitception` devuelven 404 sin llave o sesión válida.
- **Rate limiting** con Upstash y bloqueo escalonado; los paneles son *fail-closed* si Redis no responde.
- **Sesiones:** cookies `HttpOnly` de Firebase (`createSessionCookie` + `verifySessionCookie(..., checkRevoked)`), revocables, 1 h.
- **App Check** opcional con reCAPTCHA Enterprise.

</details>

> Firebase Storage **no se usa**. Todas las imágenes van a **Cloudinary** y la URL se guarda en Firestore.

---

<a name="estructura"></a>

## 🗂️ Estructura del proyecto

```text
fitmania/
├── app/                        # App Router
│   ├── api/                    # admin, auth, payments, recepcion, me, forum,
│   │                           # sandbox, cron, public, security, uploads, health
│   ├── fitministration/        # panel admin (oculto)
│   ├── fitception/             # panel recepción (oculto)
│   ├── planes/ tienda/ foro/   # páginas públicas
│   ├── pago/ carrito/ compras/ # checkout e historial
│   ├── perfil/ registro/ login/
│   ├── sandbox/ offline/       # landing sandbox + fallback PWA
│   ├── planilla-ingresos/      # contingencia en papel
│   └── legal/                  # términos, privacidad, cookies
├── components/                 # admin, auth, home, layout, profile, recepcion,
│                               # sandbox, legal, seo, pwa, ui
├── lib/                        # firebase, auth-helpers, payments/, sandbox/,
│                               # mfa*, access-token*, offline-entries, env
├── services/                   # mail, cloudinary
├── tests/                      # node:test + reglas + Playwright
├── tools/                      # generate-qr-keys, load-test, optimize-images
├── scripts/                    # bootstrap, claims, diagnósticos, sandbox, wiki
├── docs/                       # runbook, sandbox, schema, servicios, staging…
├── public/                     # iconos, imágenes, productos y avatares
├── firestore.rules             # reglas de seguridad
├── firestore.indexes.json      # índices compuestos
├── proxy.ts                    # CSP, puertas, CSRF, rate limit
├── instrumentation.ts          # validación de entorno + Sentry
└── vercel.json                 # crons diarios
```

---

<table align="center">
  <tr>
    <td align="center"><a href="Home">🏠<br><b>Inicio</b></a></td>
    <td align="center"><a href="Guia-rapida">🚀<br><b>Guía rápida</b></a></td>
    <td align="center"><a href="Pagos">💳<br><b>Pagos</b></a></td>
    <td align="center"><a href="Operacion">🚢<br><b>Operación</b></a></td>
    <td align="center"><a href="FAQ">❓<br><b>FAQ</b></a></td>
  </tr>
</table>

<p align="right"><sub><a href="Home">⬆️ Volver al inicio de la wiki</a></sub></p>
