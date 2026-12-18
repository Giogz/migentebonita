import { useEffect } from 'react'
import { SITE } from '../data/seed'
import { useShop } from '../store/useShop'

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el) }
  el.setAttribute('content', content)
}
function setLink(rel, href, extra = {}) {
  const sel = `link[rel="${rel}"]${extra.hreflang ? `[hreflang="${extra.hreflang}"]` : ''}`
  let el = document.head.querySelector(sel)
  if (!el) { el = document.createElement('link'); el.rel = rel; Object.entries(extra).forEach(([k, v]) => el.setAttribute(k, v)); document.head.appendChild(el) }
  el.href = href
}

/** SEO por página: title, description, canonical, hreflang, Open Graph y JSON-LD. */
export function useSeo({ title, description, path = '/', image = '/img/storefront.webp', jsonLd }) {
  const lang = useShop((s) => s.lang)
  useEffect(() => {
    const full = title ? `${title} | ${SITE.short}` : `${SITE.name} | ${lang === 'en' ? 'Latin supermarket & wholesale in Newark, DE' : 'Supermercado latino al por mayor en Newark, DE'}`
    document.title = full
    const url = SITE.url + path
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', full)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:image', SITE.url + image)
    setMeta('name', 'twitter:title', full)
    setMeta('name', 'twitter:description', description)
    setLink('canonical', url)
    setLink('alternate', url, { hreflang: 'es' })
    setLink('alternate', `${url}${url.includes('?') ? '&' : '?'}lang=en`, { hreflang: 'en' })
    let s = document.getElementById('ld-page')
    if (jsonLd) {
      if (!s) { s = document.createElement('script'); s.type = 'application/ld+json'; s.id = 'ld-page'; document.head.appendChild(s) }
      s.textContent = JSON.stringify(jsonLd)
    } else if (s) s.remove()
  }, [title, description, path, image, jsonLd, lang])
}

export const productLd = (p, price, lang) => ({
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: p.name[lang],
  sku: p.sku,
  brand: { '@type': 'Brand', name: p.brand },
  category: p.category,
  description: p.desc[lang],
  image: p.image || `${SITE.url}/img/storefront.webp`,
  offers: {
    '@type': 'Offer',
    priceCurrency: 'USD',
    price: price.toFixed(2),
    availability: p.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    eligibleQuantity: { '@type': 'QuantitativeValue', minValue: p.minCases || 1, unitText: 'case' },
    businessFunction: 'http://purl.org/goodrelations/v1#Sell',
    eligibleCustomerType: 'http://purl.org/goodrelations/v1#Business',
    seller: { '@id': `${SITE.url}/#store` },
    url: `${SITE.url}/producto/${p.slug}`,
  },
})
