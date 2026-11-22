# 💳 Pagos

Mercado Pago **Checkout Pro** es la única pasarela: tarjeta, PSE y Efecty, en pesos colombianos. Stripe se retiró (F1-23).

<table>
  <tr>
    <td><a href="Home">🏠 Inicio</a></td>
    <td><a href="Pagos#checkout-pro">🛒 Checkout</a></td>
    <td><a href="Pagos#webhook">🔔 Webhook</a></td>
    <td><a href="Pagos#conciliacion">🔁 Conciliación</a></td>
    <td><a href="Pagos#correos">✉️ Correos</a></td>
    <td><a href="Pagos#pruebas-de-pago">🧪 Pruebas</a></td>
  </tr>
</table>

---

<a name="checkout-pro"></a>

## 🛒 Checkout Pro

1. El socio entra a `/pago?planId=…` (plan) o a `/pago` con el carrito (tienda).
2. **`POST /api/payments/checkout`** recibe el ID token. El servidor calcula el monto en [`lib/payments/pricing.ts`](https://github.com/aruiz3122004/fitmania/blob/main/lib/payments/pricing.ts), guarda `payments/{fm_uuid}` en `pending` con la foto del checkout (ítems, precios, días) y devuelve la URL de Checkout Pro.
3. El cliente **no decide el precio**: si el navegador manipula el carrito, el servidor recalcula y detecta el monto alterado.

> Sin `MERCADOPAGO_ACCESS_TOKEN` el checkout responde **503** y `/api/health` marca `payments: false` (crítico).

---

<a name="webhook"></a>

## 🔔 Webhook

`POST /api/payments/mercadopago/webhook`

<details open>
<summary><b>Qué valida y qué procesa</b></summary>

- Con `MERCADOPAGO_WEBHOOK_SECRET` se exige la firma **`x-signature`**. El proxy conserva el `x-request-id` original en `x-upstream-request-id`.
- El estado se lee **siempre de la API** con el access token; nunca se confía en el cuerpo del aviso.
- Sólo se procesan los avisos `?type=payment`. Los `merchant_order` y el formato antiguo IPN (`?topic=`) reciben **200 sin procesarse**; el mismo pago llega firmado como `type=payment`.
- La clave del webhook debe ser de **la misma aplicación** del access token. Con la de otra aplicación, la simulación del panel valida pero los pagos reales dan **401 "Firma inválida"**.

</details>

### Qué hace `fulfillment.ts`

[`lib/payments/fulfillment.ts`](https://github.com/aruiz3122004/fitmania/blob/main/lib/payments/fulfillment.ts) aplica el resultado en **una transacción** (decisiones en `lib/payments/transitions.ts`, con pruebas):

| Resultado | Efecto |
|---|---|
| **Aprobado** | Activa el plan (`days`) o descuenta stock, crea `orders/{ref}`, `inventory_movements` y notificación. Guarda `stockApplied`. |
| **Rechazado** | Estado `rejected` + correo. Un reintento dentro del mismo checkout puede aprobarse después. |
| **Reembolso / contracargo** | Descuenta los días o repone **sólo** las unidades que salieron. |
| **Monto o moneda distintos** | `amount_mismatch` + alerta al admin, sin efecto. |
| **Sobreventa** | Reembolso parcial automático (F1-20). |

> El webhook tiene `maxDuration = 30` y envía los correos en segundo plano con `after()`.

---

<a name="conciliacion"></a>

## 🔁 Conciliación

[`lib/payments/reconcile.ts`](https://github.com/aruiz3122004/fitmania/blob/main/lib/payments/reconcile.ts) se ejecuta:

- al volver a **`/pago/resultado`**, y
- en el **cron diario** (pendientes con más de 1 h; hasta 200 por ejecución con presupuesto de 25 s).

Un checkout sin pagos en Mercado Pago vence a las **24 h**; si se paga después, igual se aprueba.

<details>
<summary><b>Qué ve el socio al volver</b></summary>

`/pago/resultado` consulta `GET /api/payments/status` durante unos 15 s (reintenta cada 3 s mientras siga pendiente) y muestra:

| Estado | Mensaje |
|---|---|
| Aprobado | **Pago exitoso** |
| Rechazado | **Rechazado**, con "Intentar nuevamente" |
| PSE / Efecty pendiente | **En proceso** |
| Salió sin pagar (`payment_id=null`) | **Pago no completado** |

Si Mercado Pago no responde, se informa el estado guardado y el webhook o el cron lo completan. Un checkout abandonado no cobra, no envía correos y no aparece en `/compras`.

</details>

El admin ve pendientes, rechazados, monto alterado, vencidos y reembolsos en la pestaña **Pagos**, y puede conciliar uno a mano. El socio ve su historial en **`/compras`**.

---

<a name="correos"></a>

## ✉️ Correos

El correo de confirmación del plan o el recibo de la tienda lo envía **el servidor** al aprobarse el pago (nunca el cliente), en segundo plano.

- [`services/mail.ts`](https://github.com/aruiz3122004/fitmania/blob/main/services/mail.ts) llama a la **API HTTP de Resend** con timeout de 15 s y **hasta 3 reintentos** con backoff (sólo en `429` / `5xx` / error de red).
- Logs con prefijo `[mail]`.
- Cada correo lleva una **copia oculta (BCC)** al admin, **salvo** los códigos de verificación en dos pasos.

> [!WARNING]
> **Resend en modo test (sin dominio verificado):** sólo entrega a la cuenta dueña de Resend. Cualquier otro destinatario recibe **403** (definitivo, sin reintentos). La UI no falla: el ticket PQRS o la orden ya quedaron guardados. Además Gmail suele mandarlo a **Spam**. Para clientes reales hay que verificar el dominio (SPF/DKIM/DMARC) y cambiar `MAIL_FROM`.

---

<a name="pruebas-de-pago"></a>

## 🧪 Pruebas de pago

1. Credenciales de **prueba** de Mercado Pago en `.env.local`.
2. Un **comprador de prueba** (Tus integraciones → Cuentas de prueba). El comprador **no** debe tener abierta la sesión del vendedor: Checkout Pro desactiva el botón de pagar sin mostrar error.
3. Para el webhook local, Mercado Pago no puede llamar a `localhost`:

```bash
cloudflared tunnel --url http://localhost:3000
```

Pon esa URL https en `MERCADOPAGO_PUBLIC_URL` (sólo `.env.local`) y configúrala en *Tus integraciones → Webhooks* (evento **Pagos**, clave de la misma aplicación).

4. Compra y verifica en la terminal: `[mp-webhook] … approved`, `[mail] Enviado…`; en Firestore: orden, stock y plan; en el panel: pestaña **Pagos**.

<details>
<summary><b>Simulador de la API (sin navegador)</b></summary>

`MERCADOPAGO_API_URL` (sólo desarrollo) apunta a un simulador de la API para probar escenarios de pago sin abrir Checkout Pro. **Ninguna** de las variables de desarrollo (`MERCADOPAGO_PUBLIC_URL`, `MERCADOPAGO_API_URL`) se define en Vercel.

</details>

---

## ↩️ Reembolsos y contracargos

- Un reembolso o contracargo **descuenta los días** del plan o **repone sólo** las unidades que habían salido del stock.
- Si el reembolso automático por sobreventa falla, el panel muestra **"ACCIÓN REQUERIDA"**.
- Las órdenes históricas de Stripe siguen visibles en `/compras` y en el panel, pero **no se procesan** con Stripe.

---

<table align="center">
  <tr>
    <td align="center"><a href="Home">🏠<br><b>Inicio</b></a></td>
    <td align="center"><a href="Guia-rapida">🚀<br><b>Guía rápida</b></a></td>
    <td align="center"><a href="Arquitectura">🏗️<br><b>Arquitectura</b></a></td>
    <td align="center"><a href="Operacion">🚢<br><b>Operación</b></a></td>
    <td align="center"><a href="FAQ">❓<br><b>FAQ</b></a></td>
  </tr>
</table>

<p align="right"><sub><a href="Home">⬆️ Volver al inicio de la wiki</a></sub></p>
