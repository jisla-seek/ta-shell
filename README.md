# ta-shell

Shell de desarrollo para la experiencia **Mi Perfil** de Te Apuesto.

Simula el entorno del sitio principal de TA: renderiza el layout (header + sidebar) e inyecta el microfrontend `lt-mf-customer` dentro de iframes, replicando la comunicación postMessage que hace el proyecto Java en producción.

---

## Arquitectura

```
ta-shell (localhost:3001)
├── Header  ─ barra superior de navegación TA
├── Sidebar ─ menú lateral con borde derecho suave
└── iframes
    ├── /app/teapuesto/perfil        → perfil principal (tabs + cards)
    └── /app/teapuesto/perfil/popups → modales de edición (OTP, datos, etc.)
```

El shell **no tiene lógica de negocio** — solo orquesta los iframes y retransmite postMessages.

---

## Requisitos previos

- Node.js 18+
- pnpm 8+
- `lt-mf-customer` corriendo en **`localhost:3000`**

---

## Levantar el entorno completo

Se necesitan **dos terminales** corriendo en simultáneo.

### Terminal 1 — Microfrontend (`lt-mf-customer`)

```bash
cd lt-mf-customer
npm install        # solo la primera vez
npm run dev        # inicia en http://localhost:3000
```

### Terminal 2 — Shell (`ta-shell`)

```bash
cd ta-shell
pnpm install       # solo la primera vez
pnpm dev -- -p 3001   # inicia en http://localhost:3001
```

Abrí el navegador en **[http://localhost:3001](http://localhost:3001)**.

---

## Credenciales de prueba

Los parámetros de autenticación se configuran en `app/page.tsx`:

```ts
const AUTH_PARAMS =
  '?token=<TOKEN>' +
  '&clientId=<CLIENT_ID>' +
  '&company=01' +
  '&operator=01'
```

Cambiar `token` y `clientId` para probar con distintos usuarios. Los valores actuales son de desarrollo local.

---

## URLs del microfrontend

| Ruta | Descripción |
|------|-------------|
| `http://localhost:3000/app/teapuesto/perfil` | Perfil principal — tabs Datos personales / Cambiar contraseña |
| `http://localhost:3000/app/teapuesto/perfil/popups` | Capa de modales — edición de email, celular, datos personales, contacto y OTP |

---

## Comunicación postMessage

El shell escucha y envía los siguientes tipos de mensajes:

| Tipo | Dirección | Descripción |
|------|-----------|-------------|
| `RESIZE` | MF → Shell | Ajusta la altura del iframe de perfil |
| `OPEN_POPUP` | MF → Shell | Hace visible el iframe de popups y le reenvía el mensaje |
| `MODAL_OPEN` | MF → Shell | Oculta el iframe de popups cuando se cierra el modal |
| `POPUP_RESULT` | MF → Shell | Resultado de una edición (éxito/error) |
| `LOGOUT` | MF → Shell | Cierra sesión del usuario |

---

## Scripts disponibles

```bash
pnpm dev      # desarrollo con hot-reload
pnpm build    # build de producción
pnpm start    # sirve el build de producción
pnpm lint     # análisis estático con ESLint
```
