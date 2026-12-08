# NoeNails — Landing Page (MVP)

Landing page sencilla para **NoeNails**, pensada para programar desde Android, aprender desarrollo web paso a paso y publicar gratis en **GitHub Pages** o **Vercel**.

## Estructura del proyecto

```text
NoeNails/
├── index.html          # Estructura y textos de la página (HTML)
├── css/
│   └── styles.css      # Colores, tamaños y diseño responsive (CSS)
├── js/
│   └── app.js          # Menú móvil y botones de WhatsApp (JavaScript)
├── assets/
│   └── img/            # Carpeta para tus fotos reales
└── README.md           # Esta guía
```

## Cómo funciona cada archivo (para aprender)

1. **`index.html` (el esqueleto):** Define las secciones (`header`, portada, servicios, galería, sobre mí, contacto y `footer`).
2. **`css/styles.css` (el diseño):** Se diseñó con enfoque **mobile-first** (primero para celular, luego se adapta a PC con `@media (min-width: 768px)`). En `:root` están los colores principales.
3. **`js/app.js` (la interacción):** Abre/cierra el menú en móvil, actualiza el año del footer y arma el enlace de WhatsApp con el nombre del servicio elegido.

## Primeros pasos para personalizarla

1. Abre `js/app.js` y cambia `WHATSAPP_NUMBER` por el número real con código de país.
2. Abre `index.html` y ajusta precios, horarios, zona e Instagram/TikTok.
3. Cambia los colores en `:root` dentro de `css/styles.css` si quieres otro estilo.
4. Sube tus fotos a `assets/img/` y reemplaza los `<div class="gallery-placeholder">` en `index.html` por etiquetas `<img>`.

## Cómo verla en Android

- **Desde Termux (si tienes Python):**
  ```bash
  cd /sdcard/WebProjects/NoeNails
  python3 -m http.server 8080
  ```
  Luego abre `http://localhost:8080` en Chrome.
- **Desde Acode / Spck Editor:** Abre `index.html` y usa el botón de **Play / Preview** integrado.

## Cómo publicarla gratis

### Opción 1: GitHub Pages
1. Crea un repositorio en GitHub y sube estos archivos.
2. Ve a **Settings → Pages**.
3. En **Source**, elige la rama `main` y carpeta `/ (root)` y guarda.

### Opción 2: Vercel
1. Entra a [vercel.com](https://vercel.com) con tu cuenta de GitHub.
2. Haz clic en **Add New Project** y selecciona tu repositorio `NoeNails`.
3. Presiona **Deploy** (no requiere configuración extra).

## Próximas mejoras sugeridas (cuando quieras seguir aprendiendo)
- **v2:** Cargar los servicios desde un archivo `data/services.json` y agregar un visor modal al tocar una foto de la galería.
- **v3:** Crear un mini formulario para elegir día y hora antes de abrir WhatsApp.
