# LNORTE S.A.S Telecomunicaciones — Sitio corporativo

Sitio web oficial de **LNORTE S.A.S Telecomunicaciones**, empresa de conectividad con presencia en
Chitagá, Cácota y Bábega, Norte de Santander, Colombia.

El proyecto es una web comercial de una sola página, construida con React, TypeScript y Vite, con
identidad visual propia, animaciones avanzadas, diseño responsive y contratación directa por
WhatsApp. No incluye formularios simulados ni un backend innecesario.

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/traitinir/Lnorte)

## Vista previa

![Vista previa de escritorio de LNORTE](docs/preview-desktop.jpg)

![Vista previa móvil de LNORTE](docs/preview-mobile.jpg)

---

## 1. Stack

| Área | Tecnología |
| --- | --- |
| Interfaz | React 19 + TypeScript |
| Build | Vite 8 |
| Estilos | Tailwind CSS 4 + CSS de diseño |
| Iconografía | Lucide React |
| Animación | CSS nativa, Canvas 2D e IntersectionObserver |
| Prerender | React DOM Server + Vite SSR |
| SEO | HTML semántico, Open Graph, JSON-LD, sitemap y robots |
| Recursos | Tipografías locales subseteadas, SVG originales, OG image local |

La decisión de usar animación nativa + Canvas en lugar de una librería pesada permite mantener el
movimiento y reducir el JavaScript enviado al navegador. Las secciones estáticas se sirven
prerenderizadas y la hidratación se aplaza hasta después del primer pintado.

---

## 2. Requisitos

- Node.js **22.12 o superior** (probado con Node 24).
- npm 10 o superior.

## 3. Ejecutar localmente

```bash
npm install
npm run dev
```

Abrir la URL que indica Vite, normalmente:

```text
http://127.0.0.1:5173
```

### Compilar para producción

```bash
npm run build
npm run preview
```

`npm run build` ejecuta, en orden:

1. `typecheck`: verificación estricta de TypeScript.
2. `build:client`: compilación de assets, CSS, fuentes e imágenes.
3. `build:ssr`: compilación del entry de servidor que renderiza React a HTML.
4. `prerender`: inyecta el HTML estático dentro de `dist/index.html`.

El resultado listo para desplegar queda en `dist/`.

### Scripts disponibles

| Comando | Función |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run typecheck` | Verificación de TypeScript |
| `npm run build` | Build completo + prerender |
| `npm run preview` | Sirve `dist/` localmente |
| `npm run assets` | Regenera logo, símbolo, favicons y `og-image.jpg` |

`npm run assets` requiere Chrome o Edge instalados. Si el navegador está en una ruta distinta:

```bash
PLAYWRIGHT_BROWSER="C:\ruta\al\navegador.exe" npm run assets
```

---

## 4. Configuración del dominio / URL canónica

El dominio no está inventado en el código. La URL pública se toma de la variable `SITE_URL`.

1. Copiar el ejemplo:

   ```bash
   cp .env.example .env.local
   ```

2. Definir el dominio final, sin slash al final:

   ```env
   SITE_URL=https://tudominio.com
   ```

3. Volver a compilar. Esa variable alimenta:

   - `<link rel="canonical">`
   - `og:url`, `og:image` y `twitter:image`
   - JSON-LD (`url`, `logo`, `image`, `@id`)
   - `robots.txt`
   - `sitemap.xml`

Si no se define `SITE_URL`, el build usa automáticamente `VERCEL_PROJECT_PRODUCTION_URL` en Vercel
o `RENDER_EXTERNAL_URL` en Render. Para un dominio propio, define `SITE_URL` de forma explícita en
el panel del proveedor.

---

## 5. Publicar en GitHub y desplegar en Render

El proyecto es un sitio estático: no necesita servidor Node en producción. Render sirve el
contenido de `dist/` sobre su CDN y redespliega con cada push a la rama `main`.

El repositorio incluye:

- [`render.yaml`](render.yaml): configuración de Render Blueprint.
- `.node-version`: fija Node 22.12.0.
- `npm run build`: genera el HTML prerenderizado y los assets.

### 5.1 Crear el repositorio en GitHub

1. Crear un repositorio vacío en GitHub (sin README ni plantilla).
2. Desde la carpeta del proyecto:

```bash
git init
git add .
git commit -m "Sitio web LNORTE S.A.S Telecomunicaciones"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git
git push -u origin main
```

Si Git solicita autenticación, usa un token personal de GitHub o configura una clave SSH.

### 5.2 Crear el sitio en Render

#### Opción recomendada: Blueprint (`render.yaml`)

1. Entrar a [Render](https://dashboard.render.com/) → **New** → **Blueprint**.
2. Conectar la cuenta de GitHub y seleccionar el repositorio de LNORTE.
3. Render detecta `render.yaml` y crea el Static Site `lnorte-telecomunicaciones`.
4. Aplicar el Blueprint y esperar el primer build.
5. Copiar la URL gratuita `https://lnorte-telecomunicaciones.onrender.com` (o la que asigne Render).
6. En **Environment**, añadir:

   ```env
   SITE_URL=https://lnorte-telecomunicaciones.onrender.com
   ```

7. Hacer un redeploy para regenerar canonical, Open Graph, sitemap y robots con la URL definitiva.

#### Opción manual

Si no usas Blueprint:

1. Render → **New** → **Static Site**.
2. Conectar el repositorio.
3. Branch: `main`.
4. Build Command: `npm run build`.
5. Publish Directory: `dist`.
6. Añadir `NODE_VERSION=22.12.0` y `SITE_URL` con la URL pública.
7. Deploy.

### 5.3 Dominio propio

1. En Render → **Settings** → **Custom Domains**, añadir el dominio.
2. Configurar el DNS según indique Render.
3. Actualizar `SITE_URL` al dominio final, por ejemplo `https://lnorte.com`.
4. Hacer un nuevo deploy.

Cada push a `main` publica automáticamente una nueva versión. Las pull requests pueden generar
previews si esa opción está activa.

### Alternativa: Vercel

También está incluido [`vercel.json`](vercel.json):

1. Importar el repositorio en Vercel.
2. Framework: **Vite**; Build Command: `npm run build`; Output: `dist`.
3. Añadir `SITE_URL` con el dominio final.
4. Desplegar y configurar el dominio.

### Servidor estático local

```bash
npm run build
npx serve dist
```

---

## 6. Estructura del proyecto

```text
lnorte-web/
├─ index.html                  # Metadatos, JSON-LD, manifest, preloads
├─ vite.config.ts              # Vite, Tailwind, SEO y sitemap/robots
├─ render.yaml                 # Static Site en Render
├─ .node-version               # Node 22.12.0 para Render
├─ vercel.json                 # Alternativa de despliegue en Vercel
├─ seo/
│  ├─ robots.txt              # Plantilla con %SITE_URL%
│  └─ sitemap.xml             # Plantilla con %SITE_URL%
├─ scripts/
│  ├─ prerender.mjs           # Inyecta el HTML renderizado en dist/
│  ├─ generate-brand.mjs      # Logo, símbolo, favicons e iconos de app
│  ├─ generate-og.mjs         # Open Graph 1200 × 630 en JPEG
│  └─ og-template.html        # Composición visual de la imagen OG
├─ brand-source/              # Logo oficial original en PNG transparente
├─ public/
│  ├─ brand/
│  │  ├─ lnorte-logo.png      # Logotipo oficial horizontal optimizado
│  │  └─ lnorte-mark.png      # Símbolo oficial extraído para el hero
│  ├─ favicon-32.png
│  ├─ favicon-192.png
│  ├─ favicon-512.png
│  ├─ apple-touch-icon.png
│  ├─ og-image.jpg
│  ├─ site.webmanifest
│  └─ fonts/
│     ├─ inter-latin.woff2
│     └─ space-grotesk-latin.woff2
├─ src/
│  ├─ App.tsx
│  ├─ bootstrap.tsx            # Hidratación diferida
│  ├─ entry-server.tsx         # Render SSR para prerender
│  ├─ main.tsx                 # Entrada y primer frame estático
│  ├─ index.css                # Sistema visual y responsive
│  ├─ components/
│  │  ├─ layout/               # Navbar y Footer
│  │  ├─ sections/             # Hero, Planes, Cobertura, Tecnología, etc.
│  │  ├─ visuals/              # Ilustraciones SVG originales
│  │  ├─ effects/              # Canvas, cursor, progreso, pausa de animaciones
│  │  └─ ui/                   # Logo, botones, Reveal, TiltCard, etc.
│  ├─ data/
│  │  ├─ plans.ts              # Precios y velocidades oficiales
│  │  ├─ coverage.ts           # Localidades
│  │  ├─ faqs.ts               # Preguntas frecuentes
│  │  └─ navigation.ts
│  └─ lib/
│     ├─ whatsapp.ts           # Número, mensajes y codificación
│     └─ hooks.ts
├─ docs/                       # Capturas de vista previa
├─ licenses/                   # Licencias de las tipografías
└─ THIRD_PARTY_LICENSES.md
```

---

## 7. WhatsApp: único canal transaccional

Número oficial: **+57 322 456 2025**

Base: `https://wa.me/573224562025`

Todos los enlaces se construyen con `waLink(mensaje)` en
[`src/lib/whatsapp.ts`](src/lib/whatsapp.ts), usando `encodeURIComponent` para evitar errores con
tildes, espacios y signos de puntuación. Ningún CTA comercial es decorativo.

| Acción | Mensaje |
| --- | --- |
| Botón flotante | Información general sobre los servicios |
| Hero / Navbar / CTA final | Intención de contratar Internet |
| Consulta de cobertura | Mensaje con marcador `Mi ubicación es:` |
| Plan urbano o rural | Velocidad, zona y precio del plan seleccionado |
| Cobertura especial | Alternativa de hasta 30 Mbps por $50.000 en Cácota/Bábega |
| Asesoría de planes | Información según la zona del usuario |
| Contacto del footer | Información general |

Los planes y precios deben editarse en [`src/data/plans.ts`](src/data/plans.ts). Si cambian, también
hay que actualizar el `OfferCatalog` de `index.html` para mantener sincronizado el JSON-LD.

---

## 8. Contenido y datos sensibles

- Precios, velocidades y categorías se muestran exactamente como fueron suministrados.
- No se inventaron instalación gratuita, permanencia, simetría, promociones, horarios, reseñas,
  certificaciones, coordenadas ni perfiles sociales.
- La cobertura siempre se presenta sujeta a validación.
- La alternativa de 30 Mbps / $50.000 se muestra como **cobertura especial**, separada de los
  planes urbanos y rurales.
- La misión y la visión son las propuestas institucionales del brief y deben ser aprobadas por
  LNORTE antes de publicar.
- Las ilustraciones son originales y editoriales; no son fotografías ni mapas exactos de cobertura.

---

## 9. SEO implementado

- `lang="es-CO"`, title y meta description orientados a búsquedas locales.
- Open Graph y Twitter Card con imagen local 1200 × 630.
- Canonical y URLs sociales absolutas a partir de `SITE_URL`.
- Datos estructurados `Organization` + `LocalBusiness`, `WebSite` y `FAQPage`.
- `hasOfferCatalog` con los siete planes oficiales.
- `robots.txt` y `sitemap.xml` generados en el build.
- HTML semántico, encabezados jerárquicos y enlaces rastreables.
- Favicon SVG, PNG, Apple Touch Icon y manifest.
- Sin reseñas, ratings, horarios ni coordenadas inventadas.
- Prerender completo: el contenido principal está en el HTML inicial, incluso sin JavaScript.

---

## 10. Rendimiento y accesibilidad

- El HTML de todas las secciones se prerenderiza.
- La hidratación de React se programa después del primer frame y se adelanta ante la primera
  interacción.
- Las animaciones de secciones fuera del viewport se pausan con IntersectionObserver.
- El canvas del hero limita DPR y FPS, se pausa fuera de pantalla y respeta
  `prefers-reduced-motion`.
- Las tipografías se autoalojan, subsetean y precargan.
- Los visuales son SVG originales; no hay imágenes de stock, videos de fondo ni peticiones a
  terceros.
- `prefers-reduced-motion` desactiva animaciones, cursor personalizado y movimiento decorativo.
- Skip link, foco visible, trampa de foco en el menú móvil, `aria-expanded` en acordeones y menú,
  estados `aria-hidden`/`inert`, textos alternativos en visuales y contraste cuidado.
- El cursor personalizado solo se activa en dispositivos con puntero fino y no se muestra con
  movimiento reducido.

### Nota de medición

Las métricas de Lighthouse pueden variar mucho según la carga de la máquina, la red y el navegador.
Para una medición representativa, cerrar otras pestañas/procesos pesados y ejecutar Lighthouse en
una ventana headless limpia contra `npm run preview`. Los objetivos de diseño son:

- LCP bajo 2,5 s en 4G.
- CLS 0.
- Sin desplazamiento horizontal entre 320 px y 1920 px.
- Accesibilidad y SEO por encima de 95.

---

## 11. Checklist de revisión manual

- [ ] Todos los CTA abren `wa.me/573224562025` con el mensaje correcto.
- [ ] WhatsApp se abre en pestaña nueva con `rel="noopener noreferrer"`.
- [ ] Los siete planes muestran velocidad y precio exactos.
- [ ] El plan de 200 Mbps conserva su etiqueta de recomendado sin cambiar sus datos.
- [ ] La cobertura especial de 30 Mbps / $50.000 está separada de los planes.
- [ ] Menú móvil abre, cierra con Escape y bloquea el scroll de fondo.
- [ ] Acordeones FAQ funcionan con teclado y `aria-expanded`.
- [ ] No hay scroll horizontal en 320, 390, 768, 1024, 1440 y 1920 px.
- [ ] El sitio conserva contenido y enlaces con JavaScript desactivado.
- [ ] `SITE_URL` corresponde al dominio de producción antes de desplegar.
- [ ] Misión, visión y textos institucionales fueron aprobados por LNORTE.

---

## 12. Licencias

Tipografías y recursos de terceros: ver [`THIRD_PARTY_LICENSES.md`](THIRD_PARTY_LICENSES.md).

El logotipo oficial fue suministrado por LNORTE S.A.S. Telecomunicaciones. Las ilustraciones
vectoriales, el sistema visual y los recursos gráficos complementarios fueron desarrollados para
este proyecto.
