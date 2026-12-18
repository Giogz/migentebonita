# Mi Gente Bonita Produce Market — sitio web

Supermercado latino en 1300 Capitol Trail, Newark, DE 19711. Venta en línea **solo al por mayor (por caja)**, bilingüe ES/EN.

**Stack:** React 19 + Vite · Tailwind CSS 3 · Zustand (estado + persistencia) · React Router · HTML5 semántico.

## Comandos
```bash
npm install
npm run dev            # desarrollo
npm run build          # producción (URLs limpias) → dist/
npm run build:preview  # vista previa estática con rutas # → dist-preview/
npm run seo            # regenera sitemap, robots, llms.txt, products.json, catalogo.html
```

## Subir a GitHub (dirección gratis github.io)
1. Crea un repositorio en GitHub, por ejemplo `mi-gente-bonita-market`, y sube el contenido de esta carpeta a la rama `main`.
2. En el repo: **Settings → Pages → Source: GitHub Actions**.
3. Listo. Cada push a `main` compila y publica solo en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.
   El workflow detecta el usuario y el nombre del repo automáticamente (rutas, sitemap, canonical y llms.txt quedan con esa dirección).

### Si más adelante usan el dominio propio
En `.github/workflows/deploy.yml` cambia `VITE_BASE` a `/` y `VITE_SITE_URL` a `https://migentebonitamarket.com`, crea `public/CNAME` con `migentebonitamarket.com`, apunta el DNS a GitHub Pages y activa *Enforce HTTPS*.

## Despliegue alternativo
- Sube `dist/` a Netlify, Vercel o Cloudflare Pages. `_redirects` y `vercel.json` ya incluidos para rutas limpias.
- Dominio configurado: `https://migentebonitamarket.com` (cambiar en `src/data/seed.js` → `SITE.url`).
- Después: registrar en Google Search Console y Bing Webmaster (enviar `/sitemap.xml`) y completar Google Business Profile.

## Contenido
- Catálogo, ofertas, textos y datos de la tienda: `src/data/seed.js` (de prueba) y editables en `/admin` (PIN demo `1234`).
- PENDIENTE confirmar: teléfono, WhatsApp, correo y horario reales.

## SEO / IA
- JSON-LD: GroceryStore + WholesaleStore, WebSite + SearchAction, FAQPage, ItemList, Product con Offer (B2B).
- `llms.txt` y `llms-full.txt` (catálogo en texto para ChatGPT, Claude, Perplexity, Gemini), `products.json` (feed), `catalogo.html` (rastreable sin JS), `robots.txt` que permite los bots de IA, sitemap con hreflang es/en.

## Importante antes de producción
El panel `/admin` guarda los datos en el navegador (localStorage): sirve para demo y pruebas. Para operar con varias personas y pedidos reales hay que conectar un backend (p. ej. Supabase/Firebase o API propia) con usuarios y contraseñas reales; las acciones del store (`src/store/useShop.js`) ya están separadas para reemplazarlas por llamadas a la API.
