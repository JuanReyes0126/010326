# Cooperativa San Francisco Javier, INC. — Sitio Web Institucional

Sitio web oficial (base de producción) de la **Cooperativa San Francisco Javier, INC.**,
cooperativa de ahorro y crédito de **Santiago de los Caballeros, República Dominicana**.

> ⚠️ Este proyecto corresponde EXCLUSIVAMENTE a la cooperativa dominicana.
> No utiliza información de ninguna otra institución con nombre similar.

---

## Stack

- **React 18 + TypeScript** (arquitectura moderna y mantenible)
- **Vite** (build tool ultrarrápido)
- **Tailwind CSS v4** (tokens de diseño vía CSS variables)
- **React Router** (rutas: `/nosotros`, `/ahorros`, `/prestamos`, etc.)
- Preparado para desplegar en **Vercel** sin configuración adicional.

## Inicio rápido

```bash
npm install
npm run dev        # desarrollo en http://localhost:3000
npm run build      # build de producción en /dist
npm run typecheck  # verificación de tipos TypeScript
```

## Variables de entorno

Copiar `.env.example` a `.env` y completar cuando existan los valores oficiales:

| Variable | Descripción |
|---|---|
| `VITE_CONTACT_ENDPOINT` | Endpoint del backend para el formulario de contacto (con validación server-side y rate limiting). Sin configurar, el envío se simula. |
| `VITE_WHATSAPP_NUMBER` | Número oficial de WhatsApp (NO usar otro número hasta confirmación). |
| `VITE_ANALYTICS_ID` | ID de analytics respetuoso con la privacidad (opcional). |

**Nunca** subir `.env`, API keys, tokens ni credenciales al repositorio.

## Cómo cambiar la información institucional

Todo el contenido está **separado de los componentes** para facilitar su mantenimiento
y una futura integración con CMS:

| Archivo | Contenido |
|---|---|
| `src/data/siteConfig.ts` | Nombre, contacto, dirección, horarios, navegación, redes, productos de ahorro, líneas de crédito, beneficios, pasos de afiliación, valores, directivos, categorías de noticias y configuración de la calculadora. |
| `src/data/articles.ts` | Artículos de educación financiera (convertibles en entradas de CMS). |

### Regla de oro: información pendiente

Los campos en `null` son información **aún no confirmada** por la cooperativa
(tasas, montos, plazos, requisitos, directivos, correo, WhatsApp, etc.).
La interfaz los muestra como *"a consultar"* hasta que se completen en `siteConfig.ts`.
**No deben llenarse con datos ficticios.**

Para actualizar, por ejemplo, la tasa de un producto: edite el campo `rate` del
producto correspondiente en `siteConfig.ts` — ningún componente necesita cambios.

### Identidad visual

Los colores de marca viven en las variables CSS de `:root` en `src/index.css`
(`--primary`, `--accent`, `--background`, etc.). Cuando se entregue el logotipo
oficial, basta con actualizar esas variables y sustituir el componente
`src/components/Logo.tsx`. Los colores actuales son provisionales.

## Estructura del proyecto

```
/public              → robots.txt, sitemap.xml, favicon
/src
  /components        → Header, Footer, Calculator, ContactForm, MapEmbed,
                       Cards (ahorro, crédito, artículo…), UI compartida, iconos SVG propios
  /data              → siteConfig.ts, articles.ts  (contenido separable → CMS)
  /lib               → formato RD$, amortización, estado abierto/cerrado, SEO
  /pages             → Inicio, Nosotros, Ahorros, Préstamos, Servicios, Calculadoras,
                       Educación, Noticias, Hazte socio, Contacto, Acceso, Legales, 404
```

## Características

- **Mobile first** (375px → 1440px+), navegación hamburguesa accesible.
- **Accesibilidad WCAG**: skip-link, foco visible, ARIA, labels, contraste, `prefers-reduced-motion`.
- **SEO**: metadata dinámica por página, OpenGraph, Twitter Cards, JSON-LD
  (`FinancialService`/`Organization`) con **solo datos confirmados**, robots.txt y sitemap.xml.
- **Performance**: imágenes lazy, fuentes con `preconnect`, sin dependencias innecesarias.
- **Seguridad**: honeypot + rate limiting básico en el formulario, endpoint configurable,
  sin secretos en el repositorio. Cabeceras de seguridad ya configuradas en `vercel.json`
  (CSP, HSTS, X-Frame-Options, Referrer-Policy, Permissions-Policy).
- **Portal del Socio** (`/portal`): demo completa con datos ficticios claramente marcados.
  **No apto para datos reales** hasta implementar el backend — ver
  `docs/PORTAL_ARCHITECTURE.md`.

## Publicar en GitHub

```bash
# 1. En la carpeta del proyecto
git init
git add .
git commit -m "Sitio institucional — Cooperativa San Francisco Javier, INC."

# 2. Crear un repositorio vacío en github.com (sin README/LICENSE iniciales) y vincularlo
git branch -M main
git remote add origin https://github.com/TU-USUARIO/cooperativa-san-francisco-javier.git
git push -u origin main
```

El repositorio incluye un flujo de **GitHub Actions** (`.github/workflows/build.yml`)
que compila el proyecto automáticamente en cada push y verifica que nada se rompa.

> **Propiedad intelectual:** todo el contenido, diseño y código de este proyecto
> pertenecen a la Cooperativa San Francisco Javier, INC. No se incluye licencia de
> uso público; todos los derechos quedan reservados.

## Despliegue (Vercel)

1. Conectar el repositorio de GitHub en Vercel.
2. Framework: **Vite** (detectado automáticamente).
3. Configurar las variables de entorno si aplica.
4. `npm install` + `npm run build` → publicar `dist/`.
5. `vercel.json` aplica automáticamente las cabeceras de seguridad y el cacheo de assets.

## Optimización pendiente de imágenes (WebP)

Las fotografías actuales viven en un host externo (`image.qwenlm.ai`). Para eliminar esa
dependencia y mejorar LCP/peso, descargarlas y servirlas localmente en WebP:

```bash
mkdir -p public/img
# 1) Descargar cada imagen (URLs en src/data/siteConfig.ts → images)
curl -o public/img/santiago.png "https://image.qwenlm.ai/generated-images/6ff5f9a0-60e8-477a-b9f9-32a0968dadab/_result.png"
# 2) Convertir a WebP (requiere cwebp: brew install webp / apt install webp)
cwebp -q 82 -m 6 public/img/santiago.png -o public/img/santiago.webp
# 3) Repetir con el resto y actualizar las rutas en `images` (siteConfig.ts)
```

Cuando todas estén en `public/img/`, eliminar `https://image.qwenlm.ai` del `img-src`
de la CSP en `vercel.json`.

## Próximos pasos con la institución

1. Logotipo oficial → actualizar `Logo.tsx` y variables CSS.
2. Tasas, montos, plazos y requisitos oficiales → completar `siteConfig.ts`.
3. Historia, misión, visión y valores oficiales → completar `siteConfig.ts` / `Nosotros.tsx`.
4. Fotografía institucional real → sustituir URLs en `images` (`siteConfig.ts`).
5. Correo y WhatsApp oficiales, redes sociales → `contactInfo` / `socialLinks`.
6. Backend del formulario de contacto + CMS de noticias/artículos.
7. Revisión jurídica de páginas legales antes de publicar.
