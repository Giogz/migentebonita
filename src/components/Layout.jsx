import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Search, ShoppingBasket, Menu, X, MapPin, Phone, Clock, MessageCircle, Trash2, Truck } from 'lucide-react'
import { useShop, cartSummary } from '../store/useShop'
import { useT, money } from '../i18n'
import { Logo, ProductArt, QtyStepper } from './ui'

function LangToggle({ dark }) {
  const lang = useShop((s) => s.lang)
  const setLang = useShop((s) => s.setLang)
  return (
    <div className={`flex rounded-full p-0.5 text-xs font-bold ${dark ? 'bg-white/10' : 'bg-black/5'}`}>
      {['es', 'en'].map((l) => (
        <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={`rounded-full px-2.5 py-1.5 uppercase transition ${lang === l ? 'bg-selva-700 text-white' : dark ? 'text-white/70' : 'text-black/55'}`}>{l}</button>
      ))}
    </div>
  )
}

function Header() {
  const { t, LK } = useT()
  const s = useShop((st) => st.settings)
  const count = useShop((st) => Object.values(st.cart).reduce((a, b) => a + b, 0))
  const openCart = useShop((st) => st.openCart)
  const [q, setQ] = useState('')
  const [menu, setMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const nav = useNavigate()
  const loc = useLocation()
  useEffect(() => { const f = () => setScrolled(window.scrollY > 8); f(); window.addEventListener('scroll', f); return () => window.removeEventListener('scroll', f) }, [])
  useEffect(() => setMenu(false), [loc.pathname])
  const submit = (e) => { e.preventDefault(); nav(`/tienda?q=${encodeURIComponent(q)}`) }
  const links = [['/tienda', t('shop')], ['/ofertas', t('offers')], ['/visitanos', t('visit')], ['/preguntas', t('faq')]]
  return (
    <>
      <div className="bg-selva-900 text-white">
        <div className="container-x flex h-9 items-center justify-between gap-4 text-xs">
          <p className="truncate font-medium">{LK(s, 'announce')}</p>
          <div className="hidden shrink-0 items-center gap-4 text-white/75 md:flex">
            <span className="flex items-center gap-1"><MapPin size={13} /> {s.address}, {s.city}, {s.state}</span>
            <a href={`tel:${s.phone.replace(/\D/g, '')}`} className="flex items-center gap-1 hover:text-white"><Phone size={13} /> {s.phone}</a>
          </div>
        </div>
      </div>
      <header className={`sticky top-0 z-40 transition ${scrolled ? 'bg-crema/85 shadow-sm backdrop-blur-xl' : 'bg-crema'}`}>
        <div className="container-x flex h-[72px] items-center gap-4">
          <Logo />
          <nav className="ml-6 hidden items-center gap-1 lg:flex">
            {links.map(([to, label]) => (
              <NavLink key={to} to={to} className={({ isActive }) => `rounded-full px-3.5 py-2 text-sm font-semibold transition ${isActive ? 'bg-selva-700 text-white' : 'hover:bg-black/5'}`}>{label}</NavLink>
            ))}
          </nav>
          <form onSubmit={submit} className="ml-auto hidden max-w-sm flex-1 md:block" role="search">
            <label className="relative block">
              <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-black/40" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('search')} className="input rounded-full pl-10" aria-label={t('search')} />
            </label>
          </form>
          <div className="ml-auto flex items-center gap-2 md:ml-2">
            <LangToggle />
            <button onClick={() => openCart(true)} className="relative flex items-center gap-2 rounded-full bg-chile-500 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-chile-500/30 transition hover:bg-chile-600">
              <ShoppingBasket size={18} /> <span className="hidden sm:inline">{t('cart')}</span>
              {count > 0 && <span className="grid h-5 min-w-5 place-items-center rounded-full bg-mango-400 px-1 text-[11px] text-tinta">{count}</span>}
            </button>
            <button onClick={() => setMenu(!menu)} className="grid h-10 w-10 place-items-center rounded-full hover:bg-black/5 lg:hidden" aria-label="menu">{menu ? <X /> : <Menu />}</button>
          </div>
        </div>
        {menu && (
          <div className="border-t border-black/5 bg-crema lg:hidden">
            <div className="container-x space-y-1 py-4">
              <form onSubmit={submit} className="mb-3 md:hidden"><input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('search')} className="input rounded-full" /></form>
              {links.map(([to, label]) => <NavLink key={to} to={to} className="block rounded-xl px-3 py-3 font-semibold hover:bg-black/5">{label}</NavLink>)}
            </div>
          </div>
        )}
      </header>
    </>
  )
}

function CartDrawer() {
  const { t, L } = useT()
  const st = useShop()
  const open = st.cartOpen
  const { items, subtotal, volumeSaved, cases } = cartSummary(st)
  const min = st.settings.minOrder
  const pct = Math.min(100, (subtotal / min) * 100)
  const nav = useNavigate()
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; }, [open])
  return (
    <div className={`fixed inset-0 z-50 ${open ? '' : 'pointer-events-none'}`} aria-hidden={!open}>
      <div onClick={() => st.openCart(false)} className={`absolute inset-0 bg-tinta/50 backdrop-blur-sm transition ${open ? 'opacity-100' : 'opacity-0'}`} />
      <aside className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-crema shadow-2xl transition duration-300 ${open ? 'translate-x-0' : 'translate-x-full'}`} role="dialog" aria-label={t('cart')}>
        <div className="flex items-center justify-between border-b border-black/5 px-5 py-4">
          <h2 className="text-xl font-extrabold">{t('cart')} <span className="text-black/40">· {cases} {t('cases')}</span></h2>
          <button onClick={() => st.openCart(false)} className="grid h-10 w-10 place-items-center rounded-full hover:bg-black/5"><X /></button>
        </div>
        <div className="px-5 pt-4">
          <div className="rounded-2xl bg-white p-3 ring-1 ring-black/5">
            <div className="flex justify-between text-xs font-semibold"><span>{t('minOrder')}: {money(min)}</span>{subtotal < min ? <span className="text-chile-600">{t('missing')} {money(min - subtotal)}</span> : <span className="text-selva-600">✓</span>}</div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-black/5"><div className="h-full rounded-full bg-gradient-to-r from-mango-400 to-selva-500 transition-all" style={{ width: `${pct}%` }} /></div>
            <p className="mt-2 text-[11px] text-black/50">{t('storeNote')}</p>
          </div>
        </div>
        <div className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
          {items.length === 0 && (
            <div className="grid h-full place-items-center text-center">
              <div><p className="text-6xl">🧺</p><p className="mt-3 font-semibold">{t('emptyCart')}</p>
                <button onClick={() => { st.openCart(false); nav('/tienda') }} className="btn-dark mt-4">{t('continue')}</button></div>
            </div>
          )}
          {items.map(({ p, qty, pr, line }) => (
            <div key={p.id} className="flex gap-3 rounded-2xl bg-white p-3 ring-1 ring-black/5">
              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl"><ProductArt p={p} className="[&_span]:text-4xl" /></div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">{L(p.name)}</p>
                <p className="text-xs text-black/50">{t('caseOf')} {p.caseQty} · {money(pr.finalCase)}/{t('case')}</p>
                {pr.tier && <p className="text-xs font-semibold text-selva-600">-{pr.tier.off}% {t('volume').toLowerCase()}</p>}
                <div className="mt-2 flex items-center justify-between">
                  <QtyStepper id={p.id} qty={qty} />
                  <span className="font-bold">{money(line)}</span>
                </div>
              </div>
              <button onClick={() => st.setQty(p.id, 0)} className="self-start text-black/30 hover:text-chile-500" aria-label="remove"><Trash2 size={16} /></button>
            </div>
          ))}
        </div>
        {items.length > 0 && (
          <div className="space-y-2 border-t border-black/5 bg-white px-5 py-4">
            {volumeSaved > 0 && <div className="flex justify-between text-sm text-selva-700"><span>{t('volume')}</span><span>-{money(volumeSaved)}</span></div>}
            <div className="flex justify-between text-lg font-extrabold"><span>{t('subtotal')}</span><span>{money(subtotal)}</span></div>
            <button disabled={subtotal < min} onClick={() => { st.openCart(false); nav('/pedido') }} className="btn-primary w-full">{t('checkout')} →</button>
            <p className="text-center text-xs text-black/45">{t('noPay')}</p>
          </div>
        )}
      </aside>
    </div>
  )
}

function Footer() {
  const { t, LK } = useT()
  const s = useShop((st) => st.settings)
  const cats = useShop((st) => st.categories)
  const { L } = useT()
  return (
    <footer className="relative mt-24 overflow-hidden bg-selva-950 text-white">
      <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-selva-600/30 blur-3xl" />
      <div className="container-x relative grid gap-10 py-16 md:grid-cols-4">
        <div className="md:col-span-1">
          <Logo dark />
          <p className="mt-4 text-sm text-white/65">{t('footerAbout')}</p>
          <p className="mt-3 text-xs text-mango-300">{t('onlineWholesale')}</p>
        </div>
        <div>
          <h3 className="font-bold">{t('categories')}</h3>
          <ul className="mt-3 space-y-1.5 text-sm text-white/65">{cats.slice(0, 8).map((c) => <li key={c.id}><Link to={`/tienda/${c.id}`} className="hover:text-white">{c.emoji} {L({ es: c.es, en: c.en })}</Link></li>)}</ul>
        </div>
        <div>
          <h3 className="font-bold">{t('visit')}</h3>
          <ul className="mt-3 space-y-2 text-sm text-white/65">
            <li className="flex gap-2"><MapPin size={16} className="mt-0.5 shrink-0" /><a href={s.mapsUrl} target="_blank" rel="noreferrer" className="hover:text-white">{s.address}<br />{s.city}, {s.state} {s.zip}</a></li>
            <li className="flex gap-2"><Phone size={16} className="mt-0.5" /><a href={`tel:${s.phone.replace(/\D/g, '')}`}>{s.phone}</a></li>
            <li className="flex gap-2"><MessageCircle size={16} className="mt-0.5" /><a href={`https://wa.me/${s.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold">{t('hours')}</h3>
          <ul className="mt-3 space-y-2 text-sm text-white/65">{s.hours.map((h, i) => <li key={i} className="flex gap-2"><Clock size={16} className="mt-0.5 shrink-0" /><span>{LK(h, 'day')}<br /><b className="text-white">{h.time}</b></span></li>)}</ul>
          <p className="mt-4 flex items-center gap-2 text-sm text-white/65"><Truck size={16} /> {s.deliveryRadius} mi</p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-wrap items-center justify-between gap-2 py-5 text-xs text-white/45">
          <p>© {new Date().getFullYear()} Mi Gente Bonita Produce Market · Newark, DE. {t('rights')}</p>
          <div className="flex gap-4"><a href={`${import.meta.env.BASE_URL}catalogo.html`} className="hover:text-white">Catálogo / Catalog</a><Link to="/admin" className="hover:text-white">{t('admin')}</Link></div>
        </div>
      </div>
    </footer>
  )
}

function Toast() {
  const toast = useShop((s) => s.toast)
  if (!toast) return null
  return <div key={toast.id} className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 animate-rise rounded-full bg-tinta px-5 py-3 text-sm font-semibold text-white shadow-2xl">{toast.msg}</div>
}

function WhatsFab() {
  const s = useShop((st) => st.settings)
  return (
    <a href={`https://wa.me/${s.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:scale-105">
      <MessageCircle size={26} />
    </a>
  )
}

export default function Layout() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only">Skip</a>
      <Header />
      <main id="main" className="flex-1"><Outlet /></main>
      <Footer />
      <CartDrawer />
      <Toast />
      <WhatsFab />
    </div>
  )
}
