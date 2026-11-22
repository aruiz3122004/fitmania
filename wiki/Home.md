<div align="center">
  <img src="https://raw.githubusercontent.com/aruiz3122004/fitmania/main/public/icons/icon-512.png" alt="FITMANIA" width="96" />

  <h1>FITMANIA Wiki</h1>

  <p><b>Tu Pasión. Tu Fuerza.</b></p>

  <p>Portal de navegación del proyecto: guía rápida, arquitectura, pagos, operación y preguntas frecuentes.</p>

  <p>Documentación pensada para leerse por bloques. Nada de scroll infinito: abre sólo lo que necesitas.</p>
</div>

<table align="center">
  <tr>
    <td align="center"><a href="Guia-rapida">🚀<br><b>Guía rápida</b></a></td>
    <td align="center"><a href="Arquitectura">🏗️<br><b>Arquitectura</b></a></td>
    <td align="center"><a href="Pagos">💳<br><b>Pagos</b></a></td>
    <td align="center"><a href="Operacion">🚢<br><b>Operación</b></a></td>
    <td align="center"><a href="FAQ">❓<br><b>FAQ</b></a></td>
    <td align="center"><a href="https://github.com/aruiz3122004/fitmania#indice">📖<br><b>README</b></a></td>
    <td align="center"><a href="https://fitmania-seven.vercel.app">🌐<br><b>Demo</b></a></td>
  </tr>
</table>

> [!IMPORTANT]
> **Producción:** <https://fitmania-seven.vercel.app> · **Salud:** [`/api/health`](https://fitmania-seven.vercel.app/api/health) · **Repositorio:** [aruiz3122004/fitmania](https://github.com/aruiz3122004/fitmania)
>
> **Mercado Pago Checkout Pro es la única pasarela.** Stripe se retiró (F1-23); las órdenes históricas se siguen mostrando.

---

## 🚀 Empieza por aquí

| Si quieres… | Ve a |
|---|---|
| Levantar el proyecto en tu máquina | [Guía rápida](Guia-rapida) |
| Entender cómo se hablan Next.js, Firebase y Mercado Pago | [Arquitectura](Arquitectura) |
| Ver el recorrido de un pago hasta la activación del plan | [Pagos](Pagos) |
| Desplegar, diagnosticar o restaurar producción | [Operación](Operacion) |
| Resolver un error o una duda concreta | [FAQ](FAQ) |
| Probar el sitio sin tocar datos reales | [Guía rápida → Modo sandbox](Guia-rapida#modo-sandbox) |
| Leer el detalle completo del proyecto | [README del repositorio](https://github.com/aruiz3122004/fitmania#indice) |

---

<details open>
<summary><b>🧭 Índice de la wiki</b> &nbsp;·&nbsp; pulsa para plegar</summary>

| Bloque | Páginas |
|:--|:--|
| **Empezar** | [Inicio](Home)<br>[Guía rápida](Guia-rapida)<br>[Requisitos](Guia-rapida#requisitos)<br>[Variables de entorno](Guia-rapida#variables-de-entorno)<br>[Modo sandbox](Guia-rapida#modo-sandbox) |
| **Diseño** | [Arquitectura](Arquitectura)<br>[Capas y flujo](Arquitectura#capas-y-flujo)<br>[Autenticación y roles](Arquitectura#autenticacion-y-roles)<br>[Modelo de datos](Arquitectura#modelo-de-datos)<br>[Seguridad](Arquitectura#seguridad) |
| **Dinero** | [Pagos](Pagos)<br>[Checkout Pro](Pagos#checkout-pro)<br>[Webhook](Pagos#webhook)<br>[Conciliación](Pagos#conciliacion)<br>[Correos](Pagos#correos) |
| **Operar** | [Operación](Operacion)<br>[Despliegue](Operacion#despliegue)<br>[Health check](Operacion#health-check)<br>[Runbook](Operacion#runbook)<br>[Respaldos](Operacion#respaldos) |
| **Soporte** | [FAQ](FAQ)<br>[Errores comunes](FAQ#errores-comunes)<br>[Preguntas de negocio](FAQ#preguntas-de-negocio) |

</details>

---

## 📊 Estado del proyecto

**FITMANIA** es la plataforma del gimnasio: planes de membresía, tienda, foro, PQRS, panel de administración y estación de recepción con pase QR firmado.

| Dato | Valor |
|---|---|
| Frontend | Next.js 16.4.3 · React 19 · Tailwind CSS v4 |
| Backend | API Routes de Next.js · Firebase Admin SDK |
| Datos | Firestore (proyecto `fitmania-e1748`) + Firebase Auth |
| Pagos | Mercado Pago Checkout Pro (tarjeta, PSE, Efecty; COP) |
| Deploy | Vercel + crons diarios |
| Pruebas | 90 unitarias · 19 de reglas · 9 E2E · 4 de sandbox |
| Estado | Producción activa (`/api/health` en verde al 22-11-2026) |

> [!NOTE]
> El **modo sandbox** es un despliegue aparte con su propio proyecto de Firebase. Cualquier visitante puede probar los tres roles sin tocar los datos reales. Ver [Guía rápida → Modo sandbox](Guia-rapida#modo-sandbox).

---

## 🔎 Buscar en la wiki

GitHub no ejecuta JavaScript en las páginas, así que no hay un campo de búsqueda real. Usa **`Ctrl` + `F`** en la página que tengas abierta o esta tabla por palabra clave:

| Palabra clave | Página |
|---|---|
| instalar, clonar, arrancar | [Guía rápida](Guia-rapida) |
| variables, `.env`, secretos | [Guía rápida → Variables](Guia-rapida#variables-de-entorno) |
| sandbox, demo, cuenta temporal | [Guía rápida → Sandbox](Guia-rapida#modo-sandbox) |
| Next.js, Firebase, capas | [Arquitectura](Arquitectura) |
| MFA, roles, claims, admin | [Arquitectura → Auth](Arquitectura#autenticacion-y-roles) |
| Firestore, colecciones, reglas | [Arquitectura → Datos](Arquitectura#modelo-de-datos) |
| Mercado Pago, webhook, reembolso | [Pagos](Pagos) |
| correos, Resend, BCC | [Pagos → Correos](Pagos#correos) |
| Vercel, cron, deploy | [Operación](Operacion#despliegue) |
| health, 503, diagnóstico | [Operación → Health](Operacion#health-check) |
| respaldos, PITR, staging | [Operación → Respaldos](Operacion#respaldos) |
| error, no llega el correo, QR | [FAQ](FAQ) |

---

<p align="center"><sub>FITMANIA © 2026 · Tu Pasión. Tu Fuerza. · <a href="https://github.com/aruiz3122004/fitmania">Repositorio</a> · <a href="https://fitmania-seven.vercel.app">Demo</a></sub></p>
