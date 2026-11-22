# 🚀 Guía rápida

De cero a la aplicación corriendo en local, con los paneles y el sandbox funcionando.

<table>
  <tr>
    <td><a href="Home">🏠 Inicio</a></td>
    <td><a href="Guia-rapida#requisitos">📋 Requisitos</a></td>
    <td><a href="Guia-rapida#variables-de-entorno">🔑 Variables</a></td>
    <td><a href="Guia-rapida#roles-y-paneles">🛠️ Roles</a></td>
    <td><a href="Guia-rapida#modo-sandbox">🧪 Sandbox</a></td>
    <td><a href="Guia-rapida#pruebas">✅ Pruebas</a></td>
  </tr>
</table>

---

<a name="requisitos"></a>

## 📋 Requisitos

| Herramienta | Versión / nota |
|---|---|
| **Node.js** | 20 o superior. El CI usa Node 24 para ejecutar TypeScript nativo en `node --test`. |
| **npm** | Incluido con Node. El proyecto usa `package-lock.json`. |
| **Java 21** | Sólo para las pruebas de reglas de Firestore y el sandbox local (emulador). |
| **Firebase CLI** | Opcional: `npx firebase ...` para desplegar reglas e índices. |
| **Cuenta Firebase** | Proyecto `fitmania-e1748` (Auth + Firestore). |
| **Mercado Pago** | Credenciales de prueba o producción y la clave del webhook. |

---

<a name="instalacion"></a>

## 📦 Instalar

```bash
git clone https://github.com/aruiz3122004/fitmania.git
cd fitmania
npm install
```

Copia la plantilla de entorno:

```bash
cp .env.example .env.local
```

En PowerShell:

```powershell
Copy-Item .env.example .env.local
```

---

<a name="variables-de-entorno"></a>

## 🔑 Variables de entorno

Completa como mínimo las **críticas** (`[C]`). La lista completa, con dónde se consigue cada valor, está en [`docs/servicios.md`](https://github.com/aruiz3122004/fitmania/blob/main/docs/servicios.md) y en [`.env.example`](https://github.com/aruiz3122004/fitmania/blob/main/.env.example).

<details open>
<summary><b>Variables críticas</b> — sin ellas la app no opera y <code>/api/health</code> falla</summary>

| Variable | Para qué |
|---|---|
| `NEXT_PUBLIC_FIREBASE_API_KEY` | SDK web de Firebase |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | SDK web de Firebase |
| `FIREBASE_PROJECT_ID` | Admin SDK |
| `FIREBASE_CLIENT_EMAIL` | Admin SDK |
| `FIREBASE_PRIVATE_KEY_B64` | Clave de la cuenta de servicio (PEM en base64) |
| `MERCADOPAGO_ACCESS_TOKEN` | Cobros |
| `MERCADOPAGO_WEBHOOK_SECRET` | Firma `x-signature` del webhook |
| `ADMIN_GATE_KEY` | Puerta del panel admin |
| `RECEPTION_GATE_KEY` | Puerta del panel de recepción |

</details>

<details>
<summary><b>Recomendadas</b> — cada una habilita una función</summary>

| Variable | Función que apaga si falta |
|---|---|
| `UPSTASH_REDIS_REST_URL` / `_TOKEN` | Rate limiting |
| `RESEND_API_KEY` | Correos transaccionales |
| `CRON_SECRET` | Job diario de vencimientos |
| `INTERNAL_MIDDLEWARE_SECRET` | Auditoría de bloqueos |
| `NEXT_PUBLIC_SITE_URL` | URLs absolutas (SEO y correos) |
| `QR_SIGNING_PRIVATE_KEY` / `NEXT_PUBLIC_QR_PUBLIC_KEY` | Pase de acceso firmado |
| `CLOUDINARY_API_KEY` / `_SECRET` | Subidas firmadas de imágenes |
| `SENTRY_DSN` | Observabilidad |
| `NEXT_PUBLIC_SANDBOX_URL` | Botón del modo sandbox |

</details>

> **Formato de la clave privada:** usa `FIREBASE_PRIVATE_KEY_B64` (el PEM en base64). `lib/firebase-admin.ts` también acepta `FIREBASE_PRIVATE_KEY` con `\n` literales y quita las comillas.

> [!WARNING]
> **Nunca subas `.env.local`.** Está en `.gitignore`. Si una credencial se filtró, rótala.

---

<a name="arrancar"></a>

## ▶️ Arrancar

```bash
npm run dev        # → http://localhost:3000
```

Opcional: poblar el catálogo con los productos base (script local, no versionado).

```bash
node init_products.js
```

---

<a name="roles-y-paneles"></a>

## 🛠️ Roles y paneles

Los dos paneles viven en URLs **ocultas**. Se protegen en dos capas: llave `?key=` + login de Firebase con un custom claim.

| Panel | URL | Claim | Bootstrap |
|---|---|---|---|
| Administración | `/fitministration?key=<ADMIN_GATE_KEY>` | `admin: true` | `node scripts/grant-admin.js <email>` |
| Recepción | `/fitception?key=<RECEPTION_GATE_KEY>` | `receptionist: true` | `node scripts/manage-claims.js <email> receptionist on` |

Después de asignar un claim, **cierra sesión y vuelve a entrar** para que Firebase emita un token nuevo.

<details>
<summary><b>Acceso directo por rol (sin llave)</b></summary>

Las cuentas con rol ven un botón en el menú de su cuenta y en `/perfil`:

1. Login en `/login` con la cuenta admin → botón rojo **"Panel de Administración"** → entra a `/fitministration`.
2. Lo mismo con recepción → botón verde **"Panel de Recepción"** → `/fitception`.
3. Un usuario normal no ve ningún botón.
4. Sin sesión, ambas URLs responden **404**.

El botón reutiliza el ID token de la sesión activa y el servidor **re-valida el claim** antes de crear la cookie. No agrega confianza nueva.

</details>

> **Recepción:** además del claim, el correo debe coincidir con `RECEPTION_AUTHORIZED_EMAIL`. Si esa variable no está definida, el login responde 500.

---

<a name="modo-sandbox"></a>

## 🧪 Modo sandbox

Copia aislada del sitio para que cualquiera pruebe socio, recepción y administración sin tocar datos reales.

| Pieza | Sitio real | Sandbox |
|---|---|---|
| Firebase | proyecto real | proyecto **sólo de pruebas** |
| Pagos | Mercado Pago real | pasarela simulada |
| Correos | Resend real | buzón simulado |
| Cuenta | permanente | temporal, 2 horas, se borra al salir |

**En local:**

```bash
npm run sandbox:local     # emuladores + Next en http://localhost:3400/sandbox
```

**En la nube:** es otro despliegue del mismo código. Se activa con `NEXT_PUBLIC_SANDBOX_MODE=true` y `SANDBOX_FIREBASE_PROJECT_ID`, y se enlaza desde el sitio real con `NEXT_PUBLIC_SANDBOX_URL`.

Guía completa: [`docs/sandbox.md`](https://github.com/aruiz3122004/fitmania/blob/main/docs/sandbox.md).

---

<a name="pruebas"></a>

## ✅ Pruebas

| Comando | Qué cubre | Requisitos |
|---|---|---|
| `npm test` | 90 pruebas de lógica pura | Ninguno |
| `npm run test:rules` | 19 pruebas de `firestore.rules` | Java 21 |
| `npm run test:e2e` | 9 pruebas de navegador | `npm run build` antes |
| `npm run test:e2e:sandbox` | 4 pruebas del recorrido sandbox | Java 21 |
| `npm run lint` | ESLint | Ninguno |
| `npm run typecheck` | Tipos (`tsc --noEmit`) | Ninguno |

La CI ejecuta `npm ci`, `typecheck`, `test`, `test:rules`, `lint`, `build` y `npm audit` en cada push/PR a `main`, y semanalmente.

---

<a name="scripts"></a>

## 🧰 Scripts útiles

| Script | Qué hace |
|---|---|
| `scripts/grant-admin.js` | Asigna el claim `admin:true` a un correo. Se usa una vez. |
| `scripts/manage-claims.js` | Otorga o retira `admin` / `receptionist`. Al retirar, revoca sesiones. |
| `scripts/verify-mail.mjs` | Valida la API key de Resend y lista dominios. Con `--send` envía una prueba. |
| `scripts/check-orders.mjs` | Lista las últimas órdenes y el stock. |
| `scripts/check-plan-days.mjs` | Verifica que los planes tengan `days` válidos. |
| `scripts/clean-test-data.mjs` | Borra datos de prueba. Sin flags sólo muestra qué borraría. |
| `tools/generate-qr-keys.mjs` | Genera el par de llaves del pase QR. |
| `tools/optimize-images.mjs` | Optimiza las imágenes de `public/`. |

Detalle completo en el [README → Scripts](https://github.com/aruiz3122004/fitmania#scripts).

---

<table align="center">
  <tr>
    <td align="center"><a href="Home">🏠<br><b>Inicio</b></a></td>
    <td align="center"><a href="Arquitectura">🏗️<br><b>Arquitectura</b></a></td>
    <td align="center"><a href="Pagos">💳<br><b>Pagos</b></a></td>
    <td align="center"><a href="Operacion">🚢<br><b>Operación</b></a></td>
    <td align="center"><a href="FAQ">❓<br><b>FAQ</b></a></td>
  </tr>
</table>

<p align="right"><sub><a href="Home">⬆️ Volver al inicio de la wiki</a></sub></p>
