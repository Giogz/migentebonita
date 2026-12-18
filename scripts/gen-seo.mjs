// Genera los archivos para buscadores y asistentes de IA a partir del catálogo (src/data/seed.js):
// sitemap.xml, robots.txt, llms.txt, llms-full.txt, products.json (feed), catalogo.html (catálogo estático rastreable),
// favicon.svg, manifest.webmanifest, y reglas de redirección SPA (_redirects / vercel.json).
// Cuando el catálogo venga de una base de datos, este script debe leer de la API en lugar del seed.
import { writeFileSync, mkdirSync } from 'node:fs'
import { SITE, categories, products, faqs, settings } from '../src/data/seed.js'

const out = new URL('../public/', import.meta.url)
mkdirSync(out, { recursive: true })
const w = (f, s) => writeFileSync(new URL(f, out), s)
const U = SITE.url
const today = new Date().toISOString().slice(0, 10)
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const live = products.filter((p) => p.active)
const catName = (id) => categories.find((c) => c.id === id)
const addr = `${settings.address}, ${settings.city}, ${settings.state} ${settings.zip}`
const faqA = (a) => a.replace('{min}', settings.minOrder).replace('{radius}', settings.deliveryRadius).replace('{free}', settings.freeDeliveryOver)

// sitemap
const urls = ['/', '/tienda', '/ofertas', '/visitanos', '/preguntas', '/catalogo.html', ...categories.map((c) => `/tienda/${c.id}`), ...live.map((p) => `/producto/${p.slug}`)]
w('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.map((u) => `  <url><loc>${U}${u}</loc><lastmod>${today}</lastmod><changefreq>${u.startsWith('/producto') ? 'weekly' : 'daily'}</changefreq><priority>${u === '/' ? '1.0' : u.startsWith('/tienda') ? '0.9' : '0.7'}</priority>
    <xhtml:link rel="alternate" hreflang="es" href="${U}${u}"/><xhtml:link rel="alternate" hreflang="en" href="${U}${u}?lang=en"/></url>`).join('\n')}
</urlset>
`)

// robots: abierto a buscadores y a los rastreadores de IA
w('robots.txt', `# Mi Gente Bonita Produce Market
User-agent: *
Allow: /
Disallow: ${new URL(U).pathname.replace(/\/$/, '')}/admin
Disallow: ${new URL(U).pathname.replace(/\/$/, '')}/pedido

# Asistentes de IA / AI assistants: bienvenidos
User-agent: GPTBot
Allow: /
User-agent: OAI-SearchBot
Allow: /
User-agent: ChatGPT-User
Allow: /
User-agent: ClaudeBot
Allow: /
User-agent: Claude-SearchBot
Allow: /
User-agent: Claude-User
Allow: /
User-agent: PerplexityBot
Allow: /
User-agent: Google-Extended
Allow: /
User-agent: Applebot-Extended
Allow: /
User-agent: Bingbot
Allow: /

Sitemap: ${U}/sitemap.xml
`)

// llms.txt (estándar llmstxt.org) + versión completa con todo el catálogo
const llms = `# Mi Gente Bonita Produce Market

> Supermercado latino abierto a todo el público en ${addr}, EE. UU. En la tienda cualquier persona compra lo que necesite, por unidad, por libra o por docena. En línea (${U}) se hacen pedidos por caja completa para recoger o recibir. Latin supermarket in Newark, Delaware, open to everyone: buy any amount in store; online orders are by the full case.

Datos clave / Key facts:
- Dirección / Address: ${addr} (Google Maps: ${settings.mapsUrl})
- Teléfono / Phone: ${settings.phone} · WhatsApp: +${settings.whatsapp}
- Idiomas / Languages: español, English
- En tienda no hay compra mínima / No minimum in store.
- Pedido mínimo en línea / Online minimum: $${settings.minOrder} USD. Descuento por volumen desde 5 y 10 cajas del mismo producto.
- Recoger en tienda o entrega local (${settings.deliveryRadius} millas). No se cobra en línea; se paga al recoger o recibir.
- Productos de todo el mundo: latinoamericanos, mexicanos, centroamericanos, peruanos, caribeños, asiáticos y marcas de Estados Unidos.

## Categorías / Categories
${categories.map((c) => `- [${c.es} / ${c.en}](${U}/tienda/${c.id}): ${c.descEs}`).join('\n')}

## Páginas / Pages
- [Catálogo completo en texto / Full catalog](${U}/llms-full.txt)
- [Catálogo HTML](${U}/catalogo.html)
- [Feed de productos JSON](${U}/products.json)
- [Ofertas de la semana / Weekly deals](${U}/ofertas)
- [Cómo llegar y horario / Directions & hours](${U}/visitanos)
- [Preguntas frecuentes / FAQ](${U}/preguntas)
`
w('llms.txt', llms)
w('llms-full.txt', `${llms}
## Pedidos por caja en línea / Online case catalog (precios por caja en USD, sujetos a cambio; en tienda también por unidad)
${categories.map((c) => {
  const ps = live.filter((p) => p.category === c.id)
  if (!ps.length) return ''
  return `\n### ${c.es} / ${c.en}\n${ps.map((p) => `- ${p.name.es} / ${p.name.en} — ${p.brand} — caja de ${p.caseQty} ${p.unit.es} — $${p.casePrice.toFixed(2)} por caja — SKU ${p.sku} — ${p.stock > 0 ? 'disponible / in stock' : 'agotado / sold out'} — ${U}/producto/${p.slug}`).join('\n')}`
}).join('\n')}

## Preguntas frecuentes / FAQ
${faqs.map((f) => `- ${f.qEs}\n  ${faqA(f.aEs)}\n- ${f.qEn}\n  ${faqA(f.aEn)}`).join('\n')}
`)

// feed JSON (útil para Google Merchant / agentes)
w('products.json', JSON.stringify({
  store: { name: SITE.name, url: U, address: addr, phone: settings.phone, inStore: 'retail, open to everyone', onlineSales: 'full cases only', currency: 'USD', minOrder: settings.minOrder },
  updated: today,
  products: live.map((p) => ({ sku: p.sku, name_es: p.name.es, name_en: p.name.en, brand: p.brand, category: catName(p.category)?.en, case_qty: p.caseQty, unit: p.unit.en, case_price: p.casePrice, price_per_unit: +(p.casePrice / p.caseQty).toFixed(2), availability: p.stock > 0 ? 'in_stock' : 'out_of_stock', origin: p.origin || null, url: `${U}/producto/${p.slug}` })),
}, null, 2))

// catálogo HTML estático (rastreable sin JavaScript)
const ld = { '@context': 'https://schema.org', '@type': 'ItemList', name: 'Pedidos por caja Mi Gente Bonita', itemListElement: live.map((p, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Product', name: p.name.es, alternateName: p.name.en, sku: p.sku, brand: { '@type': 'Brand', name: p.brand }, url: `${U}/producto/${p.slug}`, offers: { '@type': 'Offer', price: p.casePrice.toFixed(2), priceCurrency: 'USD', availability: p.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock', eligibleCustomerType: 'http://purl.org/goodrelations/v1#Business' } } })) }
w('catalogo.html', `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Catálogo por caja | Mi Gente Bonita Produce Market, Newark DE</title>
<meta name="description" content="Catálogo de pedidos por caja de Mi Gente Bonita Produce Market, supermercado latino abierto para todos en ${esc(addr)}.">
<link rel="canonical" href="${U}/catalogo.html"><script type="application/ld+json">${JSON.stringify(ld)}</script>
<style>body{font-family:system-ui,sans-serif;max-width:960px;margin:auto;padding:24px;color:#10201a;background:#fbf7ef}h1{color:#0d3b29}h2{margin-top:32px;color:#167d4e}table{width:100%;border-collapse:collapse;background:#fff}td,th{padding:8px;border-bottom:1px solid #eee;text-align:left;font-size:14px}a{color:#d42620}</style></head><body>
<h1>Mi Gente Bonita Produce Market — Pedidos por caja / Case orders</h1>
<p>${esc(addr)} · ${esc(settings.phone)} · <a href="${U}/">Comprar en línea / Shop online</a>. Supermercado abierto para todos: en tienda se compra por unidad o por libra; en línea, por caja completa (pedido mínimo $${settings.minOrder}).</p>
${categories.map((c) => { const ps = live.filter((p) => p.category === c.id); return ps.length ? `<h2 id="${c.id}">${c.emoji} ${esc(c.es)} / ${esc(c.en)}</h2><p>${esc(c.descEs)}</p><table><tr><th>Producto / Product</th><th>Marca</th><th>Caja</th><th>Precio por caja</th></tr>${ps.map((p) => `<tr><td><a href="${U}/producto/${p.slug}">${esc(p.name.es)}</a><br><small>${esc(p.name.en)}</small></td><td>${esc(p.brand)}</td><td>${p.caseQty} ${esc(p.unit.es)}</td><td>$${p.casePrice.toFixed(2)}</td></tr>`).join('')}</table>` : '' }).join('')}
</body></html>`)

// favicon (logo moderno) y manifest
w('favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#167d4e"/><path d="M41 13c5-6 10-6 13-4-2 4-6 7-12 8z" fill="#7fd2a6"/><path d="M38 34 50 14c2-3 6-1 5 2L45 37z" fill="#f97316"/><path d="M19 34c-6-2-8-9-4-14 2-3 6-3 8-1 0-3 4-5 7-3 4 2 3 10-1 15z" fill="#47b77f"/><path d="M24 35c-3-8 1-16 8-17 7-1 11 6 9 13z" fill="#ffc629"/><path d="M9 33h46l-5 18a5 5 0 0 1-5 4H19a5 5 0 0 1-5-4z" fill="#ec3b33"/><path d="M9 33h46l-1.2 4.5H10.2z" fill="#b01c17"/></svg>`)
w('manifest.webmanifest', JSON.stringify({ name: SITE.name, short_name: 'Mi Gente Bonita', start_url: './', display: 'standalone', background_color: '#fbf7ef', theme_color: '#0d3b29', icons: [{ src: 'favicon.svg', sizes: 'any', type: 'image/svg+xml' }] }, null, 2))

// Rutas limpias en hosting estático (Netlify / Vercel)
w('_redirects', '/*    /index.html   200\n')
writeFileSync(new URL('../vercel.json', import.meta.url), JSON.stringify({ rewrites: [{ source: '/((?!img/|assets/|.*\\..*).*)', destination: '/index.html' }] }, null, 2))

console.log(`SEO: ${urls.length} URLs en sitemap, ${live.length} productos en llms-full.txt / products.json / catalogo.html`)
