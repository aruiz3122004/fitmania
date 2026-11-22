# ❓ FAQ

Respuestas cortas a las dudas que más aparecen al instalar, probar y operar FITMANIA.

<table>
  <tr>
    <td><a href="Home">🏠 Inicio</a></td>
    <td><a href="FAQ#errores-comunes">🐞 Errores comunes</a></td>
    <td><a href="FAQ#preguntas-de-negocio">💼 Negocio</a></td>
    <td><a href="FAQ#seguridad-y-datos">🛡️ Seguridad</a></td>
    <td><a href="FAQ#alcance-del-proyecto">📌 Alcance</a></td>
  </tr>
</table>

---

<a name="errores-comunes"></a>

## 🐞 Errores comunes

<details open>
<summary><b>No puedo entrar al panel: la URL responde 404</b></summary>

Es el comportamiento esperado si falta la llave o la sesión. Prueba en este orden:

1. Abre `/fitministration?key=<ADMIN_GATE_KEY>` (o `/fitception?key=<RECEPTION_GATE_KEY>`).
2. Inicia sesión con una cuenta que tenga el claim correcto.
3. Si el claim se acaba de asignar, **cierra sesión y vuelve a entrar** (el token viejo no lo trae).
4. Verifica que `ADMIN_GATE_KEY` / `RECEPTION_GATE_KEY` en Vercel coincidan con la llave usada.

</details>

<details>
<summary><b>El botón "Panel de Administración" no aparece</b></summary>

El botón sólo se muestra si el token del usuario trae el claim `admin: true` (o `receptionist: true`). Cierra sesión del sitio y vuelve a entrar. Si sigue sin aparecer, confirma el claim con `node scripts/manage-claims.js <email>`.

</details>

<details>
<summary><b>Recepción responde 500 al iniciar sesión</b></summary>

Falta `RECEPTION_AUTHORIZED_EMAIL`. Esa variable es obligatoria para `/fitception`: el login exige que el correo coincida **y** que la cuenta tenga el claim `receptionist`.

</details>

<details>
<summary><b>No llega el correo de PQRS o del pago</b></summary>

1. Revisa **spam**.
2. Comprueba que `RESEND_API_KEY` esté configurada.
3. Si el dominio no está verificado, Resend **sólo entrega a la cuenta dueña**; el resto recibe 403 definitivo (sin reintentos) y la UI no falla porque el dato ya quedó guardado.
4. Diagnóstico: `node scripts/verify-mail.mjs` y `node scripts/verify-mail.mjs --send --to=<correo>`.

</details>

<details>
<summary><b>El webhook responde 401 "Firma inválida"</b></summary>

`MERCADOPAGO_WEBHOOK_SECRET` pertenece a otra aplicación. Debe ser la clave de **la misma aplicación** del `MERCADOPAGO_ACCESS_TOKEN`. Corrígelo en Vercel y re-despliega.

</details>

<details>
<summary><b>El pago se aprobó pero el plan no se activó</b></summary>

1. Mira la pestaña **Pagos** del admin: puede estar `pending`, `amount_mismatch` o vencido.
2. Revisa los logs `[mp-webhook]` en Vercel.
3. Concilia a mano desde el panel o espera al cron diario (pendientes de más de 1 h).
4. Recuerda que el cliente nunca escribe el plan: si el webhook y el cron fallan, el plan no se activa.

</details>

<details>
<summary><b>Un pago de prueba no funciona en Checkout Pro</b></summary>

Usa un **comprador de prueba** y **no** tengas abierta la sesión del vendedor en el mismo navegador. Checkout Pro desactiva el botón de pagar sin mostrar error cuando detecta esa combinación.

</details>

<details>
<summary><b>El QR de un socio no abre el pase</b></summary>

- El pase firmado vence a las **24 h**: pide regenerarlo desde `/perfil`.
- Si rotaste `QR_SIGNING_PRIVATE_KEY`, todos los pases guardados quedan inválidos.
- Con `QR_REQUIRE_SIGNED=true` se rechazan los QR antiguos que sólo contenían el UID.
- La verificación local usa `NEXT_PUBLIC_QR_PUBLIC_KEY`; si falta, el modo sin conexión no puede validar.

</details>

<details>
<summary><b>El error de Firebase dice "Invalid PEM formatted message"</b></summary>

La clave privada llegó con `\n` literales o con comillas. Usa `FIREBASE_PRIVATE_KEY_B64` (PEM en base64), que es el formato recomendado. `lib/firebase-admin.ts` también limpia `FIREBASE_PRIVATE_KEY` si decides usar esa variante.

</details>

<details>
<summary><b>Cambié una variable en Vercel y no surte efecto</b></summary>

Las variables se leen en el arranque del runtime. Después de editarlas hay que **re-desplegar**.

</details>

<details>
<summary><b>La app funciona pero `/api/health` da 503</b></summary>

Algún check crítico está en `false`. Revisa el JSON: `firestore`, `config` y `payments` son críticos. `rateLimit`, `email` y `cron` también se reportan, pero su caída apaga una función concreta.

</details>

<details>
<summary><b>No puedo desplegar las reglas de Firestore</b></summary>

Firebase Storage ya no se usa: el comando correcto es

```bash
npx firebase deploy --only firestore:rules,firestore:indexes --project fitmania-e1748
```

Verifica que la cuenta tenga permisos sobre `fitmania-e1748` y que `firebase.json` no incluya un bloque `storage`.

</details>

---

<a name="preguntas-de-negocio"></a>

## 💼 Preguntas de negocio

<details open>
<summary><b>¿Qué métodos de pago acepta?</b></summary>

Mercado Pago Checkout Pro: tarjeta, PSE y Efecty, en COP. Stripe se retiró porque no ofrece cuentas a comercios de Colombia.

</details>

<details>
<summary><b>¿Cómo se activa un plan?</b></summary>

Sólo el servidor escribe el campo `plan` de `users/{uid}` cuando Mercado Pago confirma el pago. La duración sale de `planes/{id}.days`; se guardan `inicio`, `expira` y `dias_total`, más el acompañante si aplica.

</details>

<details>
<summary><b>¿Cómo funciona el control de acceso?</b></summary>

Cada socio tiene un pase QR firmado (HMAC) de 24 h en `/perfil`. Recepción lo escanea con cámara o entrada manual y valida la firma **localmente**, incluso sin internet. Cada ingreso queda en `entry_logs` y actualiza `daily_stats` en una transacción.

</details>

<details>
<summary><b>¿Qué pasa si se cae el internet en la sede?</b></summary>

Los ingresos se guardan en una cola persistente del navegador (`lib/offline-entries.ts`) y se sincronizan al volver. No cierres el navegador con pendientes. También existe `/planilla-ingresos` para contingencia en papel (hasta 7 días atrás).

</details>

<details>
<summary><b>¿Cómo se controla el inventario?</b></summary>

El stock sólo se descuenta en el webhook, nunca en el cliente. Cada movimiento queda en `inventory_movements` (`sale`, `manual_adjustment`, `count_adjustment`) con antes, después y actor. Recepción puede reportar conteos y el admin aprobarlos. Si hay sobreventa, se reembolsan las unidades faltantes.

</details>

<details>
<summary><b>¿Qué es el modo sandbox?</b></summary>

Una copia aislada del sitio, con otro proyecto de Firebase, pasarela simulada y buzón de correo propio. Cualquier visitante recibe una cuenta temporal de 2 horas para probar socio, recepción y administración sin tocar datos reales. Ver [Guía rápida → Sandbox](Guia-rapida#modo-sandbox).

</details>

---

<a name="seguridad-y-datos"></a>

## 🛡️ Seguridad y datos

<details open>
<summary><b>¿Quién puede leer los pagos y las órdenes?</b></summary>

`payments` y `payment_events` no tienen acceso desde el cliente: sólo el servidor. `orders` lo lee el dueño (`uid`) o un admin; la escritura es sólo del servidor. `audit_logs` es inmutable y sólo lo lee el admin.

</details>

<details>
<summary><b>¿El usuario puede modificar su plan?</b></summary>

No. Las reglas de Firestore permiten al dueño editar sólo `username`, `avatar`, `photoURL`, `peso`, `altura` y `gender`. El campo `plan` lo escribe el Admin SDK.

</details>

<details>
<summary><b>¿Cómo se protegen los paneles?</b></summary>

Dos capas: URL oculta + llave `?key=` en el proxy + login Firebase con custom claim + cookie `HttpOnly` revocable. El botón de acceso directo reutiliza la sesión y el servidor **re-valida el claim** antes de crear la cookie.

</details>

<details>
<summary><b>¿Se pueden recuperar datos borrados?</b></summary>

Con PITR (7 días) y respaldos programados, sí. El procedimiento y el simulacro trimestral están en [Operación → Respaldos](Operacion#respaldos). Las cuentas de Firebase Auth se exportan aparte.

</details>

<details>
<summary><b>¿Dónde se guardan las imágenes?</b></summary>

En **Cloudinary**, no en Firebase Storage (que fue eliminado). Las subidas firmadas pasan por `/api/uploads/sign` y la URL se guarda en `users/{uid}.photoURL` o en el post.

</details>

---

<a name="alcance-del-proyecto"></a>

## 📌 Alcance del proyecto

<details open>
<summary><b>¿Qué incluye FITMANIA?</b></summary>

Sitio público, planes de membresía, tienda con carrito, pagos con Mercado Pago, foro comunitario, PQRS, panel de administración, estación de recepción con pase QR, caja/POS, inventario, notificaciones push, PWA, MFA por correo, modo sandbox y observabilidad con Sentry.

</details>

<details>
<summary><b>¿Qué queda pendiente?</b></summary>

Los puntos conocidos están en el [README → Deuda técnica](https://github.com/aruiz3122004/fitmania#deuda). Los de mayor impacto: verificar el dominio de Resend, crear un entorno de staging separado y activar respaldos/PITR. La facturación electrónica DIAN sigue pendiente de proveedor.

</details>

<details>
<summary><b>¿Es un proyecto comercial en operación?</b></summary>

Es el sistema del gimnasio FITMANIA. La producción está activa y el modo sandbox permite probarla sin riesgo. El checklist de salida y los bloqueantes están en [`docs/checklist-salida.md`](https://github.com/aruiz3122004/fitmania/blob/main/docs/checklist-salida.md).

</details>

<details>
<summary><b>¿Dónde reporto un problema?</b></summary>

Usa la sección **PQRS** integrada en la plataforma o contacta a la administración en el punto físico. Para temas técnicos, abre un issue en el [repositorio](https://github.com/aruiz3122004/fitmania/issues).

</details>

---

<table align="center">
  <tr>
    <td align="center"><a href="Home">🏠<br><b>Inicio</b></a></td>
    <td align="center"><a href="Guia-rapida">🚀<br><b>Guía rápida</b></a></td>
    <td align="center"><a href="Arquitectura">🏗️<br><b>Arquitectura</b></a></td>
    <td align="center"><a href="Pagos">💳<br><b>Pagos</b></a></td>
    <td align="center"><a href="Operacion">🚢<br><b>Operación</b></a></td>
  </tr>
</table>

<p align="right"><sub><a href="Home">⬆️ Volver al inicio de la wiki</a></sub></p>
