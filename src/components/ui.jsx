import { Link } from 'react-router-dom'
import { Plus, Minus, ShoppingBasket, Check } from 'lucide-react'
import { useState } from 'react'
import { useShop, priceFor } from '../store/useShop'
import { useT, money } from '../i18n'

export const img = (name) => `${import.meta.env.BASE_URL}img/${name}.webp`

const FLAGS = { MX: '🇲🇽', GT: '🇬🇹', PE: '🇵🇪', CR: '🇨🇷', US: '🇺🇸', SV: '🇸🇻', HN: '🇭🇳', CO: '🇨🇴', DO: '🇩🇴', EC: '🇪🇨' }
export const flag = (c) => FLAGS[c] || ''

/** Logo moderno: canasta + pimiento + zanahoria + hoja, versión vector del logo original. */
export function LogoMark({ className = 'h-11 w-11' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#167d4e" />
      <rect x="3" y="3" width="58" height="58" rx="13" fill="none" stroke="#ffd65c" strokeOpacity=".35" strokeWidth="1.5" />
      <path d="M41 13c5-6 10-6 13-4-2 4-6 7-12 8z" fill="#7fd2a6" />
      <path d="M38 34 50 14c2-3 6-1 5 2L45 37z" fill="#f97316" />
      <path d="M44 19l3 2M42 24l3 2M40 29l3 2" stroke="#c2410c" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M19 34c-6-2-8-9-4-14 2-3 6-3 8-1 0-3 4-5 7-3 4 2 3 10-1 15z" fill="#47b77f" />
      <path d="M24 35c-3-8 1-16 8-17 7-1 11 6 9 13z" fill="#ffc629" />
      <path d="M32 18c0-3 1-5 3-6" stroke="#126441" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <path d="M9 33h46l-5 18a5 5 0 0 1-5 4H19a5 5 0 0 1-5-4z" fill="#ec3b33" />
      <path d="M9 33h46l-1.2 4.5H10.2z" fill="#b01c17" />
      <path d="M19 41l2 10M27 41l1 10M37 41l-1 10M45 41l-2 10" stroke="#fff" strokeOpacity=".35" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

export function Logo({ dark = false }) {
  return (
    <Link to="/" className="group flex items-center gap-2.5" aria-label="Mi Gente Bonita Market">
      <LogoMark className="h-11 w-11 shrink-0 transition group-hover:rotate-[-6deg]" />
      <span className="leading-none">
        <span className={`block text-[11px] font-bold uppercase tracking-[.22em] ${dark ? 'text-mango-300' : 'text-selva-600'}`}>Mi Gente</span>
        <span className={`block font-display text-[22px] font-extrabold ${dark ? 'text-white' : 'text-tinta'}`}>Bonita<span className="text-chile-500">.</span> <span className={`hidden text-sm font-semibold sm:inline ${dark ? 'text-white/60' : 'text-black/45'}`}>Market</span></span>
      </span>
    </Link>
  )
}

/** Imagen del producto: foto si el admin subió una; si no, arte de categoría (placeholder elegante). */
export function ProductArt({ p, className = '', big = false }) {
  const cats = useShop((s) => s.categories)
  const c = cats.find((x) => x.id === p.category)
  const color = c?.color || '#167d4e'
  if (p.image) return <img src={p.image} alt={p.name.es} loading="lazy" className={`h-full w-full object-cover ${className}`} />
  return (
    <div className={`relative grid h-full w-full place-items-center overflow-hidden ${className}`} style={{ background: `radial-gradient(120% 90% at 30% 20%, ${color}22, ${color}10 45%, #fff 100%)` }}>
      <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-20 blur-xl" style={{ background: color }} />
      <div className="absolute inset-x-6 bottom-4 h-3 rounded-full bg-black/10 blur-md" />
      <span className={`relative drop-shadow-[0_10px_12px_rgba(0,0,0,.18)] transition duration-500 group-hover:scale-110 group-hover:-rotate-6 ${big ? 'text-[9rem]' : 'text-7xl'}`} role="img" aria-label={p.name.es}>{p.emoji}</span>
    </div>
  )
}

export function QtyStepper({ id, qty }) {
  const add = useShop((s) => s.addToCart)
  const setQty = useShop((s) => s.setQty)
  return (
    <div className="flex items-center rounded-full bg-selva-50 ring-1 ring-selva-200">
      <button aria-label="−" onClick={() => add(id, -1)} className="grid h-9 w-9 place-items-center rounded-full hover:bg-selva-100"><Minus size={16} /></button>
      <input aria-label="qty" value={qty} onChange={(e) => setQty(id, e.target.value)} className="w-10 bg-transparent text-center text-sm font-bold outline-none" inputMode="numeric" />
      <button aria-label="+" onClick={() => add(id, 1)} className="grid h-9 w-9 place-items-center rounded-full hover:bg-selva-100"><Plus size={16} /></button>
    </div>
  )
}

export function ProductCard({ p }) {
  const { t, L } = useT()
  const offers = useShop((s) => s.offers)
  const qty = useShop((s) => s.cart[p.id] || 0)
  const add = useShop((s) => s.addToCart)
  const notify = useShop((s) => s.notify)
  const [pulse, setPulse] = useState(false)
  const pr = priceFor(p, offers, 1)
  const out = p.stock <= 0
  return (
    <article className="group card flex flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-xl">
      <Link to={`/producto/${p.slug}`} className="relative block aspect-[5/4]">
        <ProductArt p={p} />
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {pr.offer && <span className="chip bg-chile-500 text-white shadow">-{pr.offer.percent}% {t('offTag')}</span>}
          {!out && p.stock <= 10 && <span className="chip bg-mango-400 text-tinta">{t('lowStock')}</span>}
        </div>
        {p.origin && <span className="absolute right-3 top-3 text-xl" title={p.origin}>{flag(p.origin)}</span>}
        <span className="absolute bottom-3 left-3 chip bg-white/90 text-tinta ring-1 ring-black/5 backdrop-blur">📦 {t('caseOf')} {p.caseQty}</span>
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-black/45">{p.brand}</p>
        <Link to={`/producto/${p.slug}`} className="mt-0.5 line-clamp-2 font-display text-lg font-bold leading-snug hover:text-selva-600">{L(p.name)}</Link>
        <p className="mt-0.5 text-xs text-black/50">{p.caseQty} × {L(p.unit)}</p>
        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-display text-2xl font-extrabold text-selva-800">{money(pr.casePrice)}</span>
              {pr.offer && <span className="text-sm text-black/40 line-through">{money(pr.original)}</span>}
            </div>
            <p className="text-xs text-black/50">{t('perCase')} · {money(pr.casePrice / p.caseQty)} {t('perUnit')}</p>
          </div>
          {qty > 0 ? (
            <QtyStepper id={p.id} qty={qty} />
          ) : (
            <button
              disabled={out}
              onClick={() => { add(p.id, p.minCases || 1); setPulse(true); setTimeout(() => setPulse(false), 600); notify(`✓ ${L(p.name)}`) }}
              className={`grid h-11 w-11 place-items-center rounded-full bg-selva-700 text-white shadow-lg transition hover:bg-selva-600 ${pulse ? 'scale-110' : ''}`}
              aria-label={t('addCase')}
            >
              {pulse ? <Check size={20} /> : <ShoppingBasket size={20} />}
            </button>
          )}
        </div>
        {out && <p className="mt-2 text-xs font-semibold text-chile-600">{t('outStock')}</p>}
      </div>
    </article>
  )
}

export function SectionHead({ eyebrow, title, action }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">{title}</h2>
      </div>
      {action}
    </div>
  )
}
