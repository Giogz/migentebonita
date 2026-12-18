import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, Clock, Phone, ShoppingBasket, Send, Truck, Store, UtensilsCrossed, PartyPopper, House, ChevronDown, BadgePercent, Sparkles, Package, Check } from 'lucide-react'
import { useMemo } from 'react'
import { useShop, priceFor } from '../store/useShop'
import { useT, money } from '../i18n'
import { img, ProductCard, ProductArt, SectionHead } from '../components/ui'
import { useSeo } from '../lib/seo'
import { faqs, SITE } from '../data/seed'

const FLAGS = '🇲🇽 🇬🇹 🇸🇻 🇭🇳 🇳🇮 🇨🇷 🇵🇦 🇨🇴 🇻🇪 🇪🇨 🇵🇪 🇧🇴 🇨🇱 🇦🇷 🇺🇾 🇵🇾 🇧🇷 🇩🇴 🇵🇷 🇨🇺 🇺🇸'.split(' ')

export function faqText(f, lang, s) {
  const a = lang === 'en' ? f.aEn : f.aEs
  return a.replace('{min}', s.minOrder).replace('{radius}', s.deliveryRadius).replace('{free}', s.freeDeliveryOver)
}

export function FaqList({ limit }) {
  const { lang } = useT()
  const s = useShop((st) => st.settings)
  return (
    <div className="divide-y divide-black/5 overflow-hidden rounded-3xl bg-white ring-1 ring-black/5">
      {faqs.slice(0, limit).map((f, i) => (
        <details key={i} className="group p-5 [&_summary::-webkit-details-marker]:hidden" open={i === 0}>
          <summary className="flex cursor-pointer items-center justify-between gap-4 font-display text-lg font-bold">
            {lang === 'en' ? f.qEn : f.qEs}
            <ChevronDown className="shrink-0 transition group-open:rotate-180" />
          </summary>
          <p className="mt-3 text-black/65">{faqText(f, lang, s)}</p>
        </details>
      ))}
    </div>
  )
}

export function MapCard() {
  const { t, LK } = useT()
  const s = useShop((st) => st.settings)
  const q = encodeURIComponent(`${s.address}, ${s.city}, ${s.state} ${s.zip}`)
  return (
    <div className="grid overflow-hidden rounded-[2rem] bg-white ring-1 ring-black/5 shadow-soft lg:grid-cols-5">
      <div className="relative min-h-[320px] bg-selva-100 lg:col-span-3">
        <a href={s.mapsUrl} target="_blank" rel="noreferrer" className="absolute inset-0 grid place-items-center text-center">
          <span><MapPin size={48} className="mx-auto text-chile-500" /><span className="mt-2 block font-display text-xl font-extrabold">{s.address}</span><span className="text-sm font-semibold text-selva-700 underline">Google Maps →</span></span>
        </a>
        {import.meta.env.VITE_HASH !== '1' && <iframe title="Mapa / Map" src={`https://www.google.com/maps?q=${q}&output=embed`} className="absolute inset-0 h-full w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />}
      </div>
      <div className="space-y-5 p-8 lg:col-span-2">
        <img src={img('storefront')} alt="Mi Gente Bonita Produce Market, Newark DE" className="h-40 w-full rounded-2xl object-cover object-[50%_35%]" loading="lazy" />
        <div className="flex gap-3"><MapPin className="text-chile-500" /><div><p className="label">{t('address')}</p><p className="font-semibold">{s.address}<br />{s.city}, {s.state} {s.zip}</p></div></div>
        <div className="flex gap-3"><Clock className="text-chile-500" /><div><p className="label">{t('hours')}</p>{s.hours.map((h, i) => <p key={i} className="font-semibold">{LK(h, 'day')}: <span className="font-normal">{h.time}</span></p>)}</div></div>
        <div className="flex gap-3"><Phone className="text-chile-500" /><div><p className="label">{t('phone')}</p><a href={`tel:${s.phone.replace(/\D/g, '')}`} className="font-semibold">{s.phone}</a></div></div>
        <a href={s.mapsUrl} target="_blank" rel="noreferrer" className="btn-dark w-full">{t('directions')} <ArrowRight size={18} /></a>
      </div>
    </div>
  )
}

export default function Home() {
  const { t, L, LK, lang } = useT()
  const { products, offers, categories, settings: s } = useShop()
  const featured = products.filter((p) => p.featured && p.active).slice(0, 8)
  const deals = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10)
    return offers.filter((o) => o.active && o.start <= today && o.end >= today).map((o) => ({ o, p: products.find((p) => p.id === o.productId) })).filter((x) => x.p)
  }, [offers, products])

  useSeo({
    description: lang === 'en'
      ? 'Latin supermarket in Newark, DE, open to everyone: fresh produce, butcher, seafood, Mexican & Latin groceries, Coca-Cola, Pepsi, candy and piñatas. Order by the case online. 1300 Capitol Trail.'
      : 'Supermercado latino en Newark, DE, abierto para todos: frutas frescas, carnicería, mariscos, abarrotes mexicanos y latinos, Coca-Cola, Pepsi, dulces y piñatas. Pedidos por caja en línea. 1300 Capitol Trail.',
    path: '/',
    jsonLd: {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: lang === 'en' ? f.qEn : f.qEs, acceptedAnswer: { '@type': 'Answer', text: faqText(f, lang, s) } })),
    },
  })

  const daysLeft = (end) => Math.max(0, Math.ceil((new Date(end + 'T23:59:59') - new Date()) / 864e5))
  const title = LK(s, 'heroTitle').split('\n')

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-selva-950 text-white">
        <div className="pointer-events-none absolute -left-32 top-10 h-[28rem] w-[28rem] rounded-full bg-selva-500/30 blur-[120px]" />
        <div className="pointer-events-none absolute right-0 top-1/2 h-[26rem] w-[26rem] rounded-full bg-chile-500/25 blur-[120px]" />
        <div className="pointer-events-none absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-mango-400/20 blur-[100px]" />
        <div className="container-x relative grid items-center gap-12 py-14 lg:grid-cols-[1.05fr_1fr] lg:py-24">
          <div className="animate-rise">
            <span className="chip bg-white/10 px-3 py-1.5 text-mango-300 ring-1 ring-white/15"><Sparkles size={14} /> Newark, Delaware · {t('openAll')}</span>
            <h1 className="mt-6 text-5xl font-extrabold leading-[.95] sm:text-6xl xl:text-7xl">
              {title[0]}<br />
              <span className="bg-gradient-to-r from-mango-300 via-zana-400 to-chile-400 bg-clip-text text-transparent">{title[1]}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/75">{LK(s, 'heroSub')}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={s.mapsUrl} target="_blank" rel="noreferrer" className="btn-primary px-7 py-4 text-base"><MapPin size={18} /> {t('directions')}</a>
              <Link to="/tienda" className="btn-ghost px-7 py-4 text-base"><Package size={18} /> {t('shopNow')}</Link>
            </div>
            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4">
              {[['🛒', t('openAll')], ['🌎', `20+ ${t('countries')}`], ['📦', t('wholesale')]].map(([e, l]) => (
                <div key={l} className="rounded-2xl bg-white/5 p-3 ring-1 ring-white/10"><dt className="text-2xl">{e}</dt><dd className="mt-1 text-xs font-semibold leading-tight text-white/75">{l}</dd></div>
              ))}
            </dl>
          </div>

          <div className="relative h-[460px] sm:h-[540px]">
            <img src={img('storefront')} alt="Fachada de Mi Gente Bonita Produce Market en Newark, DE" className="absolute left-0 top-0 h-[78%] w-[58%] rounded-[2rem] object-cover object-[50%_30%] shadow-2xl ring-1 ring-white/10" fetchpriority="high" />
            <img src={img('produce')} alt="Sección de frutas y verduras frescas" className="absolute right-0 top-8 h-[44%] w-[48%] rounded-[2rem] object-cover shadow-2xl ring-1 ring-white/10" />
            <img src={img('meat')} alt="Carnicería latina" className="absolute bottom-0 right-4 h-[44%] w-[52%] rounded-[2rem] object-cover shadow-2xl ring-1 ring-white/10" />
            <div className="absolute bottom-10 left-4 animate-floaty rounded-2xl bg-white p-3 pr-5 text-tinta shadow-2xl">
              <div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-xl bg-chile-500 text-2xl">🥭</span>
                <div><p className="text-xs font-semibold text-black/50">{t('weekly')}</p><p className="font-display font-extrabold">-20% Mango Ataulfo</p></div></div>
            </div>
            <div className="absolute right-6 top-0 animate-floaty rounded-full bg-mango-400 px-4 py-2 text-sm font-extrabold text-tinta shadow-xl [animation-delay:1.2s]">{t('fresh')} ✨</div>
          </div>
        </div>
        {/* marquee */}
        <div className="relative border-y border-white/10 bg-mango-400 py-3 text-tinta">
          <div className="flex w-max animate-marquee gap-8 whitespace-nowrap font-display text-lg font-extrabold">
            {[0, 1].map((k) => (
              <div key={k} className="flex gap-8" aria-hidden={k === 1}>
                {categories.map((c) => <span key={c.id + k}>{c.emoji} {L({ es: c.es, en: c.en })}</span>)}
                {FLAGS.map((f, i) => <span key={i + 'f' + k}>{f}</span>)}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DOS FORMAS DE COMPRAR */}
      <section className="container-x pt-20">
        <SectionHead eyebrow={t('openAll')} title={t('twoWays')} />
        <div className="grid gap-4 md:grid-cols-2">
          <a href={s.mapsUrl} target="_blank" rel="noreferrer" className="group relative min-h-[320px] overflow-hidden rounded-[2rem] bg-selva-900 text-white">
            <img src={img('entrance')} alt={t('inStoreT')} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[50%_80%] opacity-60 transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-selva-950 via-selva-950/50 to-transparent" />
            <div className="relative flex h-full flex-col justify-end p-8">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-mango-400 text-tinta"><Store /></span>
              <h3 className="mt-4 text-3xl font-extrabold">{t('inStoreT')}</h3>
              <p className="mt-2 max-w-md text-white/80">{t('inStoreD')}</p>
              <p className="mt-4 text-sm font-semibold text-mango-300">{s.address}, {s.city}, {s.state} · {t('directions')} →</p>
            </div>
          </a>
          <Link to="/tienda" className="group relative min-h-[320px] overflow-hidden rounded-[2rem] bg-chile-500 text-white">
            <img src={img('cleaning')} alt={t('onlineT')} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[50%_80%] opacity-35 mix-blend-multiply transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-chile-700 via-chile-600/60 to-transparent" />
            <div className="relative flex h-full flex-col justify-end p-8">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-chile-600"><Package /></span>
              <h3 className="mt-4 text-3xl font-extrabold">{t('onlineT')}</h3>
              <p className="mt-2 max-w-md text-white/85">{t('onlineD')}</p>
              <ul className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
                {[`${t('minOrder')} ${money(s.minOrder)}`, `-3% / -6% ${t('volume').toLowerCase()}`, t('pickupReady')].map((x) => <li key={x} className="flex items-center gap-1 rounded-full bg-white/15 px-3 py-1.5"><Check size={13} /> {x}</li>)}
              </ul>
              <p className="mt-4 text-sm font-semibold">{t('orderOnline')} →</p>
            </div>
          </Link>
        </div>
      </section>

      {/* CATEGORÍAS */}
      <section className="container-x py-20">
        <SectionHead eyebrow={t('categories')} title={lang === 'en' ? 'Everything you are looking for, under one roof' : 'Todo lo que buscas, en un solo lugar'} action={<Link to="/tienda" className="btn-light">{t('seeAll')} <ArrowRight size={16} /></Link>} />
        <div className="grid auto-rows-[180px] grid-cols-2 gap-4 md:grid-cols-4">
          {categories.map((c, i) => (
            <Link key={c.id} to={`/tienda/${c.id}`} className={`group relative overflow-hidden rounded-3xl ${i === 0 ? 'col-span-2 row-span-2' : i === 1 ? 'row-span-2' : ''}`}>
              <img src={img(c.img)} alt={L({ es: c.es, en: c.en })} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[50%_85%] transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                <span className="text-3xl">{c.emoji}</span>
                <h3 className={`font-extrabold leading-tight ${i === 0 ? 'text-3xl' : 'text-lg'}`}>{L({ es: c.es, en: c.en })}</h3>
                {i < 2 && <p className="mt-1 max-w-sm text-sm text-white/80">{LK(c, 'desc')}</p>}
              </div>
              <span className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-tinta opacity-0 transition group-hover:opacity-100"><ArrowRight size={16} /></span>
            </Link>
          ))}
          <Link to="/tienda" className="group flex flex-col justify-between rounded-3xl bg-mango-400 p-5 transition hover:bg-mango-300">
            <span className="text-4xl">🛒</span>
            <span className="flex items-end justify-between font-display text-2xl font-extrabold leading-tight">{t('seeAll')}<ArrowRight className="transition group-hover:translate-x-1" /></span>
          </Link>
        </div>
      </section>

      {/* OFERTAS */}
      {deals.length > 0 && (
        <section className="relative overflow-hidden bg-chile-500 py-20 text-white">
          <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-mango-400/40 blur-3xl" />
          <div className="container-x relative">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div><p className="text-xs font-bold uppercase tracking-[.2em] text-mango-300"><BadgePercent className="mr-1 inline" size={16} />{t('offers')}</p><h2 className="mt-2 text-4xl font-extrabold sm:text-5xl">{t('weekly')}</h2></div>
              <Link to="/ofertas" className="btn bg-white text-chile-600 hover:bg-mango-300">{t('seeAll')} <ArrowRight size={16} /></Link>
            </div>
            <div className="no-scrollbar -mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2">
              {deals.map(({ o, p }) => {
                const pr = priceFor(p, offers)
                return (
                  <Link key={o.id} to={`/producto/${p.slug}`} className="group w-[280px] shrink-0 snap-start overflow-hidden rounded-3xl bg-white text-tinta shadow-2xl">
                    <div className="relative h-44"><ProductArt p={p} /><span className="absolute left-3 top-3 rounded-2xl bg-chile-500 px-3 py-1.5 font-display text-2xl font-extrabold text-white">-{o.percent}%</span></div>
                    <div className="p-4">
                      <p className="text-xs font-bold uppercase tracking-wider text-chile-500">{LK(o, 'title')}</p>
                      <p className="mt-1 font-display text-lg font-bold">{L(p.name)}</p>
                      <div className="mt-2 flex items-baseline gap-2"><span className="font-display text-2xl font-extrabold text-selva-800">{money(pr.casePrice)}</span><span className="text-sm text-black/40 line-through">{money(p.casePrice)}</span></div>
                      <p className="mt-2 text-xs font-semibold text-black/50">⏱ {t('endsIn')} {daysLeft(o.end)}{t('days')} · {t('caseOf')} {p.caseQty}</p>
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* CÓMO FUNCIONA */}
      <section className="container-x py-20">
        <SectionHead eyebrow={t('wholesale')} title={t('howTitle')} />
        <div className="grid gap-4 md:grid-cols-3">
          {[[ShoppingBasket, t('step1'), t('step1d')], [Send, t('step2'), t('step2d')], [Truck, t('step3'), t('step3d')]].map(([Icon, h, d], i) => (
            <div key={h} className="card relative overflow-hidden p-7">
              <span className="absolute -right-2 -top-6 font-display text-[7rem] font-extrabold text-selva-50">{i + 1}</span>
              <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-selva-700 text-white"><Icon /></span>
              <h3 className="relative mt-5 text-xl font-extrabold">{h}</h3>
              <p className="relative mt-2 text-black/60">{d}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 rounded-2xl bg-mango-300/40 p-4 text-center text-sm font-semibold">💡 {t('minOrder')}: {money(s.minOrder)} · {t('volume')}: -3% ≥ 5 {t('cases')} · -6% ≥ 10 {t('cases')} · {t('deliveryFee')} {t('free').toLowerCase()} &gt; {money(s.freeDeliveryOver)}</p>
      </section>

      {/* DESTACADOS */}
      <section className="container-x pb-20">
        <SectionHead eyebrow="Top" title={t('featured')} action={<Link to="/tienda" className="btn-light">{t('seeAll')} <ArrowRight size={16} /></Link>} />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">{featured.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      </section>

      {/* PARA QUIÉN */}
      <section className="bg-selva-900 py-20 text-white">
        <div className="container-x">
          <h2 className="max-w-3xl text-4xl font-extrabold sm:text-5xl">{t('forWho')}</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[[House, t('families'), 'produce2'], [Store, t('bodegas'), 'grocery'], [UtensilsCrossed, t('restaurants'), 'meat'], [PartyPopper, t('events'), 'pinatas']].map(([Icon, l, im]) => (
              <Link to="/tienda" key={l} className="group relative h-72 overflow-hidden rounded-3xl">
                <img src={img(im)} alt={l} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[50%_85%] opacity-70 transition duration-700 group-hover:scale-110 group-hover:opacity-90" />
                <div className="absolute inset-0 bg-gradient-to-t from-selva-950 via-selva-950/30" />
                <div className="absolute bottom-0 p-5"><Icon className="text-mango-300" /><p className="mt-2 font-display text-xl font-extrabold">{l}</p></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* GALERÍA */}
      <section className="container-x py-20">
        <SectionHead eyebrow={t('visit')} title={t('galleryTitle')} />
        <p className="-mt-4 mb-8 max-w-2xl text-lg text-black/60">{t('galleryText')}</p>
        <div className="grid auto-rows-[220px] grid-cols-2 gap-4 md:grid-cols-4">
          {[['entrance', 'md:row-span-2'], ['produce', 'md:col-span-2'], ['seafood', ''], ['cleaning', 'md:row-span-2'], ['pinatas', ''], ['meat', ''], ['drinks', 'col-span-2 md:col-span-1'], ['welcome', 'md:col-span-1']].map(([n, cls]) => (
            <div key={n} className={`group overflow-hidden rounded-3xl shadow-soft ${cls}`}>
              <img src={img(n)} alt={`Mi Gente Bonita Market Newark DE – ${n}`} loading="lazy" className="h-full w-full object-cover object-[50%_80%] transition duration-700 group-hover:scale-105" />
            </div>
          ))}
        </div>
      </section>

      {/* VISITA */}
      <section className="container-x"><MapCard /></section>

      {/* FAQ */}
      <section className="container-x grid gap-10 py-20 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="eyebrow">FAQ</p>
          <h2 className="mt-2 text-4xl font-extrabold">{t('faqTitle')}</h2>
          <p className="mt-4 text-black/60">{SITE.name} · {s.address}, {s.city}, {s.state} {s.zip}</p>
          <Link to="/preguntas" className="btn-light mt-6">{t('seeAll')}</Link>
        </div>
        <FaqList limit={4} />
      </section>

      {/* CTA */}
      <section className="container-x">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-selva-700 via-selva-800 to-selva-950 p-10 text-white sm:p-16">
          <img src={img('produce2')} alt="" className="absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-luminosity" />
          <div className="relative max-w-2xl">
            <h2 className="text-4xl font-extrabold sm:text-5xl">{t('cta2')}</h2>
            <p className="mt-4 text-lg text-white/75">{t('cta2d')}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={s.mapsUrl} target="_blank" rel="noreferrer" className="btn-primary px-8 py-4 text-base"><MapPin size={18} /> {t('directions')}</a>
              <Link to="/tienda" className="btn-ghost px-8 py-4 text-base"><Package size={18} /> {t('shopNow')}</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
