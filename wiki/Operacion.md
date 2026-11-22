# 🚢 Operación

Qué hacer para desplegar, vigilar y recuperar FITMANIA en producción.

<table>
  <tr>
    <td><a href="Home">🏠 Inicio</a></td>
    <td><a href="Operacion#despliegue">🚀 Despliegue</a></td>
    <td><a href="Operacion#health-check">❤️ Health</a></td>
    <td><a href="Operacion#crons">⏰ Crons</a></td>
    <td><a href="Operacion#runbook">🧯 Runbook</a></td>
    <td><a href="Operacion#respaldos">💾 Respaldos</a></td>
  </tr>
</table>

---

<a name="produccion"></a>

## 🌐 Producción

| Componente | Dónde |
|---|---|
| Aplicación | <https://fitmania-seven.vercel.app> |
| Hosting | Vercel (proyecto `fitmania`) |
| Base de datos | Firebase `fitmania-e1748` (Auth + Firestore) |
| Health check | <https://fitmania-seven.vercel.app/api/health> |
| Repositorio | <https://github.com/aruiz3122004/fitmania> |

---

<a name="despliegue"></a>

## 🚀 Despliegue

Cada push a `main` despliega solo en Vercel; cada PR genera un preview.

**Orden obligatorio:**

1. Merge del código a `main` y esperar a que Vercel quede **Ready**.
2. Desplegar reglas e índices:

   ```bash
   npx firebase deploy --only firestore:rules,firestore:indexes --project fitmania-e1748
   ```

   Las reglas actuales cierran escrituras que usaba el código anterior.
3. Ejecutar las migraciones pendientes en **panel admin → Sistema** (primero "Simular").
4. Revisar `/api/health` y la pestaña **Pagos**.

> **Variables:** después de editar variables en Vercel hay que **re-desplegar** para que el runtime las tome.

### Checklist de salida

Antes de una salida grande, revisa [`docs/checklist-salida.md`](https://github.com/aruiz3122004/fitmania/blob/main/docs/checklist-salida.md): bloqueantes B1–B10, configuración externa y firmas.

---

<a name="health-check"></a>

## ❤️ Health check

`GET /api/health` responde **200** si todo está bien y **503** si falla algo crítico. No expone valores ni nombres de variables.

```json
{
  "status": "ok",
  "checks": {
    "firestore": { "ok": true },
    "rateLimit": { "ok": true },
    "config":    { "ok": true },
    "payments":  { "ok": true },
    "email":     { "ok": true },
    "cron":      { "ok": true }
  }
}
```

| Check en `false` | Qué significa | Qué hacer |
|---|---|---|
| `firestore` | La base no responde | Runbook §2 |
| `rateLimit` | Upstash caído; la app funciona igual | Revisar Upstash |
| `config` | Falta una variable crítica | Revisar Vercel → Environment Variables |
| `payments` | Falta o falla Mercado Pago | Runbook §5 |
| `email` | Resend no responde | Revisar API key y dominio |
| `cron` | El job diario no corrió | Revisar Vercel → Crons |

Pensado para un monitor de uptime cada 1 minuto.

---

<a name="crons"></a>

## ⏰ Crons

[`vercel.json`](https://github.com/aruiz3122004/fitmania/blob/main/vercel.json) define dos jobs diarios:

| Ruta | Horario | Qué hace |
|---|---|---|
| `/api/cron/notifications` | `0 12 * * *` | Avisos de planes por vencer y noticias pendientes |
| `/api/cron/sandbox` | `0 8 * * *` | Restaura los datos de ejemplo si no hay nadie dentro |

Ambas exigen `Authorization: Bearer $CRON_SECRET` (401 si falta).

---

<a name="runbook"></a>

## 🧯 Runbook

Guía completa: [`docs/runbook.md`](https://github.com/aruiz3122004/fitmania/blob/main/docs/runbook.md). Resumen de los escenarios:

<details open>
<summary><b>Diagnóstico en 2 minutos</b></summary>

1. Abrir `/api/health` y mirar qué check está en `false`.
2. Si la URL no responde → hosting o internet de la sede.
3. Si el panel no estaba abierto, recepción pasa a **contingencia en papel**.

</details>

<details>
<summary><b>1. Cae Vercel</b></summary>

1. Confirmar en <https://www.vercel-status.com>.
2. Recepción pasa a contingencia en papel.
3. Avisar a los socios: los pases ya cargados en el celular siguen sirviendo para identificarse.
4. Al volver, cargar la planilla en **Recepción → Historial → "Cargar planilla en papel"**.

</details>

<details>
<summary><b>2. Cae Firestore</b></summary>

1. Confirmar en <https://status.firebase.google.com>.
2. La app no puede leer planes ni validar ingresos → contingencia en papel.
3. No ejecutar migraciones ni cambios de reglas hasta que vuelva.

</details>

<details>
<summary><b>3. Se cae el internet de la sede</b></summary>

1. La cola sin conexión guarda los ingresos en el navegador (`lib/offline-entries.ts`).
2. **No cerrar el navegador** con pendientes.
3. Al volver la red, la cola se sincroniza sola.

</details>

<details>
<summary><b>4. Falla un pago</b></summary>

1. Revisar la pestaña **Pagos** del admin: pendiente, rechazado, monto alterado o vencido.
2. Conciliar a mano si hace falta.
3. Si el webhook da 401, verificar que `MERCADOPAGO_WEBHOOK_SECRET` sea de **la misma aplicación** del access token.

</details>

<details>
<summary><b>5. No llegan los correos</b></summary>

1. `node scripts/verify-mail.mjs` valida la API key y lista dominios.
2. `node scripts/verify-mail.mjs --send --to=<correo>` envía una prueba.
3. Si el dominio no está verificado, Resend sólo entrega a la cuenta dueña.

</details>

<details>
<summary><b>6. Rotar credenciales</b></summary>

Rotar `MERCADOPAGO_ACCESS_TOKEN`, `MERCADOPAGO_WEBHOOK_SECRET`, llaves de panel, `FIREBASE_PRIVATE_KEY_B64`, `RESEND_API_KEY` o `QR_SIGNING_PRIVATE_KEY` según el incidente. Actualizar Vercel, re-desplegar y revocar las sesiones si aplica.

</details>

---

<a name="respaldos"></a>

## 💾 Respaldos

Requiere plan **Blaze** y la CLI de Google Cloud (`gcloud auth login`).

<details open>
<summary><b>PITR y respaldos programados</b></summary>

```bash
gcloud config set project fitmania-e1748

# Recuperación a un punto en el tiempo (últimos 7 días)
gcloud firestore databases update --database='(default)' --enable-pitr

# Respaldo diario, retención 14 semanas
gcloud firestore backups schedules create \
  --database='(default)' --recurrence=daily --retention=14w

# Verificar
gcloud firestore backups schedules list --database='(default)'
gcloud firestore backups list --location=<ubicación>
```

</details>

<details>
<summary><b>Copia mensual fuera de la base</b></summary>

```bash
gcloud storage buckets create gs://fitmania-respaldos --location=<misma ubicación>
gcloud firestore export gs://fitmania-respaldos/$(date +%Y-%m-%d)
```

**Las cuentas de usuario no están en Firestore.** Firebase Auth se respalda aparte:

```bash
npx firebase auth:export usuarios-$(date +%Y-%m-%d).json --project fitmania-e1748
```

El archivo incluye hashes de contraseñas: guárdalo cifrado y fuera del repositorio.

</details>

<details>
<summary><b>Simulacro de restauración (trimestral)</b></summary>

Objetivo: **RTO ≤ 4 h** y **RPO ≤ 1 min** (con PITR).

1. Elegir el respaldo: `gcloud firestore backups list --location=<ubicación>`.
2. Restaurar en una base **nueva**, nunca encima de `(default)`:

   ```bash
   gcloud firestore databases restore \
     --source-backup=projects/fitmania-e1748/locations/<ubicación>/backups/<ID> \
     --destination-database=restauracion-prueba
   ```

3. Verificar `users`, `orders`, `payments` y `entry_logs`, y comparar conteos.
4. Anotar el tiempo total y borrar la base de prueba.

Si hay que restaurar de verdad, exportar sólo las colecciones dañadas e importarlas en `(default)` para no pisar los datos buenos posteriores.

</details>

---

<a name="staging"></a>

## 🧩 Staging

Hoy pruebas y producción comparten `fitmania-e1748`. Antes de la salida real conviene un proyecto aparte:

1. Crear `fitmania-staging` en Firebase (Auth + Firestore en la misma ubicación).
2. `npx firebase use staging` y desplegar reglas e índices.
3. Cargar en Vercel → **Preview** las variables de staging (Mercado Pago de prueba, llaves distintas, Upstash aparte).
4. Asignar un dominio tipo `staging.tudominio.com` a la rama `staging`.

Guía completa: [`docs/staging-y-respaldos.md`](https://github.com/aruiz3122004/fitmania/blob/main/docs/staging-y-respaldos.md).

---

## 📈 Observabilidad

- **Sentry** se activa con `SENTRY_DSN` y recibe errores de UI y servidor con `requestId`.
- **`audit_logs`** registra acciones privilegiadas (actor, cambios antes → después).
- Los logs de correo (`[mail]`) y webhook (`[mp-webhook]`) salen en la terminal de Vercel.

---

<table align="center">
  <tr>
    <td align="center"><a href="Home">🏠<br><b>Inicio</b></a></td>
    <td align="center"><a href="Guia-rapida">🚀<br><b>Guía rápida</b></a></td>
    <td align="center"><a href="Arquitectura">🏗️<br><b>Arquitectura</b></a></td>
    <td align="center"><a href="Pagos">💳<br><b>Pagos</b></a></td>
    <td align="center"><a href="FAQ">❓<br><b>FAQ</b></a></td>
  </tr>
</table>

<p align="right"><sub><a href="Home">⬆️ Volver al inicio de la wiki</a></sub></p>
