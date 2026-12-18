import { useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ArrowLeft, Check, ShoppingBasket, SlidersHorizontal, Package, Truck, Store, MessageCircle, BadgePercent, Info } from 'lucide-react'
import { useShop, priceFor, cartSummary } from '../store/useShop'
import { useT, money } from '../i18n'
import { img, ProductCard, ProductArt, QtyStepper, flag } from '../components/ui'
import { useSeo, productLd } from '../lib/seo'
import { SITE } from '../data/seed'
import { FaqList, MapCard } from './Home'

const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

export function Catalog() {
  const { t, L, LK, lang } = useT()
  const { cat } = useParams()
  const [sp, setSp] = useSearchParams()
  const q = sp.get('q') || ''
  const { products, categories, offers } = useShop()
  const [sort, setSort] = useState('pop')
  const [onlyOffers, setOnlyOffers] = useState(false)
  const c = categories.find((x) => x.id === cat)

  const list = useMemo(() => {
    let l = products.filter((p) => p.active && (!cat || p.category === cat))
    if (q) { const n = norm(q); l = l.filter((p) => norm(`${p.name.es} ${p.name.en} ${p.brand} ${p.sku}`).includes(n)) }
    if (onlyOffers) l = l.filter((p) => priceFor(p, offers).offer)
    const pr = (p) => priceFor(p, offers).casePrice
    if (sort === 'low') l = [...l].sort((a, b) => pr(a) - pr(b))
    if (sort === 'high') l = [...l].sort((a, b) => pr(b) - pr(a))
    if (sort === 'name') l = [...l].sort((a, b) => L(a.name).localeCompare(L(b.name)))
    if (sort === 'pop') l = [...l].sort((a, b) => Number(b.featured) - Number(a.featured))
    return l
  }, [products, cat, q, onlyOffers, sort, offers, lang])

  const catName = c ? L({ es: c.es, en: c.en }) : t('shop')
  useSeo({
    title: c ? `${catName} ${lang === 'en' ? 'by the case' : 'por caja'}` : (lang === 'en' ? 'Latin groceries by the case' : 'Abarrotes latinos por caja'),
    description: c ? `${LK(c, 'desc')} Mi Gente Bonita Market, Newark, DE.` : (lang === 'en' ? 'Order Latin and Mexican groceries by the case online and pick them up in Newark, DE. In store we sell by the unit too.' : 'Pide abarrotes latinos y mexicanos por caja en línea y recógelos en Newark, DE. En la tienda también vendemos por unidad.'),
    path: c ? `/tienda/${c.id}` : '/tienda',
    jsonLd: {
      '@context': 'https://schema.org', '@type': 'ItemList', name: catName,
      itemListElement: list.slice(0, 30).map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE.url}/producto/${p.slug}`, name: p.name[lang] })),
    },
  })

  return (
    <>
      <section className="relative overflow-hidden bg-selva-950 text-white">
        {c && <img src={img(c.img)} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />}
        <div className="absolute inset-0 bg-gradient-to-r from-selva-950 via-selva-950/80 to-transparent" />
        <div className="container-x relative py-14">
          <nav className="text-sm text-white/60"><Link to="/">{lang === 'en' ? 'Home' : 'Inicio'}</Link> / <Link to="/tienda">{t('shop')}</Link>{c && <> / {catName}</>}</nav>
          <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">{c ? <>{c.emoji} {catName}</> : (lang === 'en' ? 'Order by the case' : 'Pedidos por caja')}</h1>
          <p className="mt-3 max-w-2xl text-white/70">{c ? LK(c, 'desc') : t('onlineWholesale')}</p>
        </div>
      </section>
      <div className="sticky top-[72px] z-30 border-b border-black/5 bg-crema/90 backdrop-blur-xl">
        <div className="container-x no-scrollbar flex gap-2 overflow-x-auto py-3">
          <Link to="/tienda" className={`chip shrink-0 px-4 py-2 text-sm ${!cat ? 'bg-selva-700 text-white' : 'bg-white ring-1 ring-black/10'}`}>{t('all')}</Link>
          {categories.map((x) => <Link key={x.id} to={`/tienda/${x.id}`} className={`chip shrink-0 px-4 py-2 text-sm ${cat === x.id ? 'bg-selva-700 text-white' : 'bg-white ring-1 ring-black/10 hover:bg-selva-50'}`}>{x.emoji} {L({ es: x.es, en: x.en })}</Link>)}
        </div>
      </div>
      <section className="container-x py-8">
        <p className="mb-6 flex items-start gap-2 rounded-2xl bg-mango-300/40 p-4 text-sm font-semibold"><Info size={18} className="mt-0.5 shrink-0" /> {t('storeNote')}</p>
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <p className="font-semibold">{list.length} {t('results')}{q && <> · “{q}” <button className="text-chile-500" onClick={() => setSp({})}>×</button></>}</p>
          <label className="ml-auto flex items-center gap-2 text-sm"><input type="checkbox" checked={onlyOffers} onChange={(e) => setOnlyOffers(e.target.checked)} className="accent-chile-500" /> <BadgePercent size={16} /> {t('onlyOffers')}</label>
          <label className="flex items-center gap-2 text-sm"><SlidersHorizontal size={16} />
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="input w-auto py-2">
              <option value="pop">{t('sortPop')}</option><option value="low">{t('sortLow')}</option><option value="high">{t('sortHigh')}</option><option value="name">{t('sortName')}</option>
            </select>
          </label>
        </div>
        {list.length === 0 ? <p className="py-20 text-center text-black/50">🔍 —</p> :
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>}
      </section>
    </>
  )
}

export function Product() {
  const { slug } = useParams()
  const { t, L, lang } = useT()
  const { products, offers, categories } = useShop()
  const add = useShop((s) => s.addToCart)
  const openCart = useShop((s) => s.openCart)
  const qty = useShop((s) => s.cart)
  const p = products.find((x) => x.slug === slug)
  const pr = p ? priceFor(p, offers, 1) : null
  useSeo({
    title: p ? `${L(p.name)} – ${t('caseOf')} ${p.caseQty}` : t('notFound'),
    description: p ? `${p.desc[lang]} ${money(pr.casePrice)} ${t('perCase')}. Newark, DE.` : '',
    path: p ? `/producto/${p.slug}` : '/',
    jsonLd: p ? productLd(p, pr.casePrice, lang) : null,
  })
  if (!p) return <NotFound />
  const c = categories.find((x) => x.id === p.category)
  const related = products.filter((x) => x.category === p.category && x.id !== p.id && x.active).slice(0, 4)
  const inCart = qty[p.id] || 0
  return (
    <section className="container-x py-10">
      <Link to={`/tienda/${p.category}`} className="inline-flex items-center gap-1 text-sm font-semibold text-black/55 hover:text-tinta"><ArrowLeft size={16} /> {c && L({ es: c.es, en: c.en })}</Link>
      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <div className="group card relative aspect-square overflow-hidden">
          <ProductArt p={p} big />
          {pr.offer && <span className="absolute left-5 top-5 rounded-2xl bg-chile-500 px-4 py-2 font-display text-3xl font-extrabold text-white">-{pr.offer.percent}%</span>}
        </div>
        <div>
          <p className="eyebrow">{p.brand} {p.origin && <span className="ml-1 text-base">{flag(p.origin)}</span>}</p>
          <h1 className="mt-2 text-4xl font-extrabold sm:text-5xl">{L(p.name)}</h1>
          <p className="mt-2 text-black/55">{t('caseOf')} {p.caseQty} × {L(p.unit)} · {t('sku')} {p.sku}</p>
          <div className="mt-6 flex items-baseline gap-3">
            <span className="font-display text-5xl font-extrabold text-selva-800">{money(pr.casePrice)}</span>
            {pr.offer && <span className="text-xl text-black/40 line-through">{money(pr.original)}</span>}
            <span className="text-black/55">{t('perCase')}</span>
          </div>
          <p className="mt-1 text-sm text-black/55">{money(pr.casePrice / p.caseQty)} {t('perUnit')}</p>
          <div className="mt-6 rounded-2xl bg-white p-4 ring-1 ring-black/5">
            <p className="label">{t('volumeTitle')}</p>
            <div className="mt-2 grid grid-cols-3 gap-2 text-center text-sm">
              <div className="rounded-xl bg-selva-50 p-2"><p className="font-bold">1–{(p.tiers[0]?.min || 5) - 1}</p><p>{money(pr.casePrice)}</p></div>
              {p.tiers.map((tr) => <div key={tr.min} className="rounded-xl bg-selva-50 p-2"><p className="font-bold">{tr.min}+ {t('cases')}</p><p>{money(pr.casePrice * (1 - tr.off / 100))} <span className="text-selva-600">-{tr.off}%</span></p></div>)}
            </div>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {inCart > 0 ? <><QtyStepper id={p.id} qty={inCart} /><button onClick={() => openCart(true)} className="btn-dark">{t('cart')} →</button></>
              : <button disabled={p.stock <= 0} onClick={() => { add(p.id, p.minCases || 1); openCart(true) }} className="btn-primary px-8 py-4 text-base"><ShoppingBasket size={20} /> {t('addCase')}</button>}
            <span className={`chip px-3 py-2 ${p.stock > 10 ? 'bg-selva-100 text-selva-800' : p.stock > 0 ? 'bg-mango-300 text-tinta' : 'bg-chile-500 text-white'}`}>{p.stock > 0 ? <><Check size={14} /> {p.stock} {t('inStock')}</> : t('outStock')}</span>
          </div>
          <p className="mt-4 flex items-start gap-2 text-sm text-black/60"><Info size={16} className="mt-0.5 shrink-0" /> {t('storeNote')}</p>
          <p className="mt-6 text-lg leading-relaxed text-black/70">{L(p.desc)}</p>
          <ul className="mt-6 grid gap-2 text-sm sm:grid-cols-3">
            <li className="flex items-center gap-2 rounded-xl bg-white p-3 ring-1 ring-black/5"><Package size={16} className="text-selva-600" /> {t('byCase')}</li>
            <li className="flex items-center gap-2 rounded-xl bg-white p-3 ring-1 ring-black/5"><Store size={16} className="text-selva-600" /> {t('pickup')}</li>
            <li className="flex items-center gap-2 rounded-xl bg-white p-3 ring-1 ring-black/5"><Truck size={16} className="text-selva-600" /> {t('delivery')}</li>
          </ul>
        </div>
      </div>
      {related.length > 0 && (<>
        <h2 className="mb-6 mt-20 text-3xl font-extrabold">{t('related')}</h2>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">{related.map((x) => <ProductCard key={x.id} p={x} />)}</div>
      </>)}
    </section>
  )
}

export function Offers() {
  const { t, lang } = useT()
  const { products, offers } = useShop()
  const list = products.filter((p) => p.active && priceFor(p, offers).offer)
  useSeo({ title: lang === 'en' ? 'Deals of the week' : 'Ofertas de la semana', description: lang === 'en' ? 'Weekly deals on Latin groceries, produce, seafood and party supplies in Newark, DE.' : 'Ofertas semanales en abarrotes latinos, frutas, mariscos y fiestas en Newark, DE.', path: '/ofertas' })
  return (
    <>
      <section className="relative overflow-hidden bg-chile-500 text-white">
        <div className="pointer-events-none absolute -right-20 -top-20 h-96 w-96 rounded-full bg-mango-400/50 blur-3xl" />
        <div className="container-x relative py-16"><p className="font-bold uppercase tracking-[.2em] text-mango-300">🔥 {t('offers')}</p><h1 className="mt-2 text-5xl font-extrabold sm:text-6xl">{t('weekly')}</h1></div>
      </section>
      <section className="container-x py-10"><div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div></section>
    </>
  )
}

export function Checkout() {
  const { t, L, lang } = useT()
  const st = useShop()
  const { items, subtotal, volumeSaved } = cartSummary(st)
  const s = st.settings
  const [f, setF] = useState({ business: '', name: '', phone: '', email: '', type: 'familia', fulfillment: 'pickup', address: '', notes: '' })
  const [done, setDone] = useState(null)
  useSeo({ title: t('orderTitle'), description: t('noPay'), path: '/pedido' })
  const fee = f.fulfillment === 'delivery' && subtotal < s.freeDeliveryOver ? s.deliveryFee : 0
  const total = subtotal + fee
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const waText = (id) => encodeURIComponent(`Pedido ${id}\n${f.business ? f.business + ' – ' : ''}${f.name} (${f.phone})\n${items.map((i) => `• ${i.qty} × ${i.p.name.es} (${i.p.sku})`).join('\n')}\nTotal est.: ${money(total)}\n${f.fulfillment === 'pickup' ? 'Recoger en tienda' : 'Entrega: ' + f.address}`)

  if (done) return (
    <section className="container-x grid min-h-[60vh] place-items-center py-16 text-center">
      <div className="card max-w-lg p-10">
        <p className="text-6xl">🎉</p><h1 className="mt-4 text-4xl font-extrabold">{t('orderOk')}</h1>
        <p className="mt-3 text-black/60">{t('orderOkText')}</p>
        <p className="mt-6 rounded-2xl bg-selva-50 p-4 font-mono text-lg font-bold">{t('orderNo')}: {done.id}</p>
        <a href={`https://wa.me/${s.whatsapp}?text=${done.wa}`} target="_blank" rel="noreferrer" className="btn mt-6 w-full bg-[#25D366] text-white"><MessageCircle size={18} /> {t('sendWa')}</a>
        <Link to="/" className="btn-light mt-3 w-full">{t('back')}</Link>
      </div>
    </section>
  )
  if (!items.length) return <section className="container-x py-24 text-center"><p className="text-6xl">🧺</p><p className="mt-4 text-xl font-bold">{t('emptyCart')}</p><Link to="/tienda" className="btn-dark mt-6">{t('continue')}</Link></section>

  const submit = (e) => {
    e.preventDefault()
    if (subtotal < s.minOrder) return
    const order = { customer: { business: f.business, name: f.name, phone: f.phone, email: f.email, type: f.type }, fulfillment: f.fulfillment, address: f.address, notes: f.notes, items: items.map((i) => ({ id: i.p.id, sku: i.p.sku, name: i.p.name.es, qty: i.qty, price: i.pr.finalCase })), subtotal, fee, total, lang }
    const id = st.placeOrder(order)
    setDone({ id, wa: waText(id) })
  }
  return (
    <section className="container-x py-10">
      <h1 className="text-4xl font-extrabold">{t('orderTitle')}</h1>
      <form onSubmit={submit} className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="card space-y-5 p-6 sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <label><span className="label">{t('business')}</span><input value={f.business} onChange={set('business')} className="input" autoComplete="organization" /></label>
            <label><span className="label">{t('contact')}</span><input required value={f.name} onChange={set('name')} className="input" autoComplete="name" /></label>
            <label><span className="label">{t('phone')}</span><input required type="tel" value={f.phone} onChange={set('phone')} className="input" autoComplete="tel" /></label>
            <label><span className="label">{t('email')}</span><input type="email" value={f.email} onChange={set('email')} className="input" autoComplete="email" /></label>
          </div>
          <label className="block"><span className="label">{t('bizType')}</span>
            <select value={f.type} onChange={set('type')} className="input"><option value="familia">{t('families')}</option><option value="tienda">{t('bodegas')}</option><option value="restaurante">{t('restaurants')}</option><option value="evento">{t('events')}</option><option value="organizacion">{t('churches')}</option></select>
          </label>
          <div className="grid gap-3 sm:grid-cols-2">
            {[['pickup', Store, t('pickup')], ['delivery', Truck, t('delivery')]].map(([v, Icon, l]) => (
              <label key={v} className={`flex cursor-pointer items-center gap-3 rounded-2xl p-4 ring-2 transition ${f.fulfillment === v ? 'bg-selva-50 ring-selva-600' : 'bg-white ring-black/10'}`}>
                <input type="radio" name="ful" value={v} checked={f.fulfillment === v} onChange={set('fulfillment')} className="sr-only" /><Icon className="text-selva-700" /><span className="font-semibold">{l}</span>
              </label>
            ))}
          </div>
          {f.fulfillment === 'delivery' && <label className="block"><span className="label">{t('deliveryAddr')}</span><input required value={f.address} onChange={set('address')} className="input" autoComplete="street-address" /><span className="mt-1 block text-xs text-black/50">≤ {s.deliveryRadius} mi · Newark, DE</span></label>}
          <label className="block"><span className="label">{t('notes')}</span><textarea value={f.notes} onChange={set('notes')} rows={3} className="input" /></label>
        </div>
        <aside className="card h-fit space-y-3 p-6 lg:sticky lg:top-24">
          {items.map((i) => (
            <div key={i.p.id} className="flex items-center gap-3 text-sm"><div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg"><ProductArt p={i.p} className="[&_span]:text-2xl" /></div><span className="flex-1">{i.qty} × {L(i.p.name)}</span><b>{money(i.line)}</b></div>
          ))}
          <hr className="border-black/5" />
          {volumeSaved > 0 && <div className="flex justify-between text-sm text-selva-700"><span>{t('volume')}</span><span>-{money(volumeSaved)}</span></div>}
          <div className="flex justify-between text-sm"><span>{t('subtotal')}</span><span>{money(subtotal)}</span></div>
          <div className="flex justify-between text-sm"><span>{t('deliveryFee')}</span><span>{f.fulfillment === 'pickup' || fee === 0 ? t('free') : money(fee)}</span></div>
          <div className="flex justify-between text-xl font-extrabold"><span>{t('total')}</span><span>{money(total)}</span></div>
          {subtotal < s.minOrder && <p className="rounded-xl bg-chile-500/10 p-3 text-sm font-semibold text-chile-600">{t('minOrder')} {money(s.minOrder)} · {t('missing')} {money(s.minOrder - subtotal)}</p>}
          <button disabled={subtotal < s.minOrder} className="btn-primary w-full py-4">{t('placeOrder')}</button>
          <p className="text-center text-xs text-black/50">{t('noPay')}</p>
        </aside>
      </form>
    </section>
  )
}

export function Visit() {
  const { t, lang } = useT()
  useSeo({ title: lang === 'en' ? 'Visit our Latin market in Newark, DE' : 'Visita nuestro mercado latino en Newark, DE', description: lang === 'en' ? 'Mi Gente Bonita Produce Market at 1300 Capitol Trail, Newark, DE 19711. Hours, directions and phone.' : 'Mi Gente Bonita Produce Market en 1300 Capitol Trail, Newark, DE 19711. Horario, cómo llegar y teléfono.', path: '/visitanos' })
  return (
    <>
      <section className="relative h-[46vh] min-h-[320px] overflow-hidden bg-selva-950 text-white">
        <img src={img('entrance')} alt="Interior de Mi Gente Bonita Market" className="absolute inset-0 h-full w-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-selva-950 to-transparent" />
        <div className="container-x relative flex h-full items-end pb-10"><h1 className="text-5xl font-extrabold sm:text-6xl">{t('visit')}</h1></div>
      </section>
      <section className="container-x py-12"><MapCard /></section>
    </>
  )
}

export function Faq() {
  const { t, lang } = useT()
  useSeo({ title: t('faqTitle'), description: lang === 'en' ? 'Answers about shopping in store, case orders online, minimums, delivery and location of Mi Gente Bonita Market in Newark, DE.' : 'Respuestas sobre compras en tienda, pedidos por caja en línea, mínimos, entregas y ubicación de Mi Gente Bonita Market en Newark, DE.', path: '/preguntas' })
  return <section className="container-x max-w-3xl py-14"><h1 className="mb-8 text-5xl font-extrabold">{t('faqTitle')}</h1><FaqList /></section>
}

export function NotFound() {
  const { t } = useT()
  return <section className="container-x py-24 text-center"><p className="text-7xl">🌶️</p><h1 className="mt-4 text-4xl font-extrabold">404 · {t('notFound')}</h1><Link to="/" className="btn-dark mt-6">{t('back')}</Link></section>
}
