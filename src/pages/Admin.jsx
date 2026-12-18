import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { LayoutDashboard, Package, BadgePercent, ClipboardList, Settings, LogOut, Plus, Pencil, Trash2, Minus, Search, Download, Upload, RotateCcw, X, AlertTriangle, ImagePlus } from 'lucide-react'
import { useShop, priceFor } from '../store/useShop'
import { money } from '../i18n'
import { LogoMark, ProductArt } from '../components/ui'
import { useSeo } from '../lib/seo'

// Panel de administración (demo en el navegador). En producción: conectar a un backend/API con usuarios reales.

function Login() {
  const login = useShop((s) => s.login)
  const [pin, setPin] = useState('')
  const [err, setErr] = useState(false)
  return (
    <section className="grid min-h-[70vh] place-items-center bg-selva-950 px-4">
      <form onSubmit={(e) => { e.preventDefault(); setErr(!login(pin)) }} className="w-full max-w-sm rounded-3xl bg-white p-8 text-center shadow-2xl">
        <LogoMark className="mx-auto h-16 w-16" />
        <h1 className="mt-4 text-2xl font-extrabold">Panel de administración</h1>
        <p className="mt-1 text-sm text-black/55">Inventario, productos, ofertas y pedidos</p>
        <input autoFocus type="password" inputMode="numeric" value={pin} onChange={(e) => setPin(e.target.value)} placeholder="PIN" className="input mt-6 text-center text-2xl tracking-[.5em]" />
        {err && <p className="mt-2 text-sm font-semibold text-chile-600">PIN incorrecto</p>}
        <button className="btn-dark mt-4 w-full">Entrar</button>
        <p className="mt-4 text-xs text-black/40">PIN de prueba: 1234 (cámbialo en Ajustes)</p>
      </form>
    </section>
  )
}

function ConfirmBtn({ onYes, children, className, msg = '¿Seguro?' }) {
  const [ask, setAsk] = useState(false)
  if (ask) return <span className="inline-flex items-center gap-1 text-xs font-semibold">{msg} <button type="button" onClick={() => { onYes(); setAsk(false) }} className="rounded-full bg-chile-500 px-2 py-1 text-white">Sí</button><button type="button" onClick={() => setAsk(false)} className="rounded-full bg-black/10 px-2 py-1">No</button></span>
  return <button type="button" onClick={() => setAsk(true)} className={className}>{children}</button>
}

const Modal = ({ title, onClose, children }) => (
  <div className="fixed inset-0 z-[70] grid place-items-center bg-tinta/60 p-4 backdrop-blur-sm" onClick={onClose}>
    <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-crema p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
      <div className="mb-4 flex items-center justify-between"><h2 className="text-2xl font-extrabold">{title}</h2><button onClick={onClose} className="grid h-9 w-9 place-items-center rounded-full hover:bg-black/5"><X /></button></div>
      {children}
    </div>
  </div>
)

const blank = (cat) => ({ id: '', sku: '', slug: '', category: cat, emoji: '🛒', name: { es: '', en: '' }, brand: '', unit: { es: 'piezas', en: 'pieces' }, caseQty: 12, casePrice: 0, stock: 0, minCases: 1, origin: '', featured: false, active: true, image: '', tiers: [{ min: 5, off: 3 }, { min: 10, off: 6 }], desc: { es: '', en: '' } })
const slugify = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

function resizeImage(file, max = 700) {
  return new Promise((res, rej) => {
    const r = new FileReader()
    r.onload = () => { const im = new Image(); im.onload = () => { const k = Math.min(1, max / Math.max(im.width, im.height)); const c = document.createElement('canvas'); c.width = im.width * k; c.height = im.height * k; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL('image/webp', 0.8)) }; im.onerror = rej; im.src = r.result }
    r.onerror = rej; r.readAsDataURL(file)
  })
}

function ProductForm({ initial, onClose }) {
  const { categories, upsertProduct, products } = useShop()
  const [p, setP] = useState(initial)
  const [err, setErr] = useState('')
  const set = (k, v) => setP((x) => ({ ...x, [k]: v }))
  const setL = (k, l, v) => setP((x) => ({ ...x, [k]: { ...x[k], [l]: v } }))
  const save = (e) => {
    e.preventDefault()
    const slug = p.slug || slugify(p.name.en || p.name.es)
    if (products.some((x) => x.slug === slug && x.id !== p.id)) return setErr('Ya existe un producto con ese nombre/slug.')
    upsertProduct({ ...p, slug, sku: p.sku || `MGB-${Date.now().toString().slice(-5)}`, casePrice: +p.casePrice, caseQty: +p.caseQty, stock: +p.stock, minCases: +p.minCases || 1, tiers: p.tiers.map((t) => ({ min: +t.min, off: +t.off })) })
    onClose()
  }
  return (
    <form onSubmit={save} className="space-y-4">
      <div className="flex gap-4">
        <div className="group relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl bg-white ring-1 ring-black/10"><ProductArt p={p} className="[&_span]:text-5xl" /></div>
        <div className="flex-1 space-y-2">
          <label className="btn-light cursor-pointer py-2 text-sm"><ImagePlus size={16} /> Subir foto<input type="file" accept="image/*" className="hidden" onChange={async (e) => { const f = e.target.files?.[0]; if (f) set('image', await resizeImage(f)) }} /></label>
          {p.image && <button type="button" onClick={() => set('image', '')} className="ml-2 text-sm text-chile-600">Quitar foto</button>}
          <label className="block"><span className="label">o URL de imagen</span><input value={p.image.startsWith('data:') ? '' : p.image} onChange={(e) => set('image', e.target.value)} className="input" placeholder="https://…" /></label>
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <label><span className="label">Nombre (ES)</span><input required value={p.name.es} onChange={(e) => setL('name', 'es', e.target.value)} className="input" /></label>
        <label><span className="label">Name (EN)</span><input required value={p.name.en} onChange={(e) => setL('name', 'en', e.target.value)} className="input" /></label>
        <label><span className="label">Marca</span><input value={p.brand} onChange={(e) => set('brand', e.target.value)} className="input" /></label>
        <label><span className="label">Categoría</span><select value={p.category} onChange={(e) => set('category', e.target.value)} className="input">{categories.map((c) => <option key={c.id} value={c.id}>{c.emoji} {c.es}</option>)}</select></label>
        <label><span className="label">Unidades por caja</span><input type="number" min="1" required value={p.caseQty} onChange={(e) => set('caseQty', e.target.value)} className="input" /></label>
        <label><span className="label">Precio por caja (USD)</span><input type="number" step="0.01" min="0" required value={p.casePrice} onChange={(e) => set('casePrice', e.target.value)} className="input" /></label>
        <label><span className="label">Unidad (ES)</span><input value={p.unit.es} onChange={(e) => setL('unit', 'es', e.target.value)} className="input" /></label>
        <label><span className="label">Unit (EN)</span><input value={p.unit.en} onChange={(e) => setL('unit', 'en', e.target.value)} className="input" /></label>
        <label><span className="label">Stock (cajas)</span><input type="number" min="0" value={p.stock} onChange={(e) => set('stock', e.target.value)} className="input" /></label>
        <label><span className="label">Mínimo de cajas</span><input type="number" min="1" value={p.minCases} onChange={(e) => set('minCases', e.target.value)} className="input" /></label>
        <label><span className="label">SKU</span><input value={p.sku} onChange={(e) => set('sku', e.target.value)} className="input" placeholder="auto" /></label>
        <label><span className="label">Origen (MX, PE, GT…)</span><input maxLength={2} value={p.origin} onChange={(e) => set('origin', e.target.value.toUpperCase())} className="input" /></label>
        <label><span className="label">Emoji (si no hay foto)</span><input value={p.emoji} onChange={(e) => set('emoji', e.target.value)} className="input" /></label>
        <div className="flex items-end gap-4 pb-2">
          <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={p.featured} onChange={(e) => set('featured', e.target.checked)} className="accent-selva-600" /> Destacado</label>
          <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={p.active} onChange={(e) => set('active', e.target.checked)} className="accent-selva-600" /> Visible</label>
        </div>
      </div>
      <div>
        <span className="label">Descuentos por volumen</span>
        {p.tiers.map((t, i) => (
          <div key={i} className="mb-2 flex items-center gap-2 text-sm">Desde <input type="number" value={t.min} onChange={(e) => set('tiers', p.tiers.map((x, j) => (j === i ? { ...x, min: e.target.value } : x)))} className="input w-20" /> cajas → <input type="number" value={t.off} onChange={(e) => set('tiers', p.tiers.map((x, j) => (j === i ? { ...x, off: e.target.value } : x)))} className="input w-20" /> % <button type="button" onClick={() => set('tiers', p.tiers.filter((_, j) => j !== i))} className="text-chile-600"><X size={16} /></button></div>
        ))}
        <button type="button" onClick={() => set('tiers', [...p.tiers, { min: 20, off: 8 }])} className="text-sm font-semibold text-selva-700">+ Agregar nivel</button>
      </div>
      <label className="block"><span className="label">Descripción (ES)</span><textarea rows={2} value={p.desc.es} onChange={(e) => setL('desc', 'es', e.target.value)} className="input" /></label>
      <label className="block"><span className="label">Description (EN)</span><textarea rows={2} value={p.desc.en} onChange={(e) => setL('desc', 'en', e.target.value)} className="input" /></label>
      {err && <p className="text-sm font-semibold text-chile-600">{err}</p>}
      <div className="flex justify-end gap-2"><button type="button" onClick={onClose} className="btn-light">Cancelar</button><button className="btn-dark">Guardar producto</button></div>
    </form>
  )
}

function Products() {
  const { products, categories, offers, adjustStock, deleteProduct, upsertProduct } = useShop()
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('')
  const [edit, setEdit] = useState(null)
  const list = products.filter((p) => (!cat || p.category === cat) && `${p.name.es} ${p.name.en} ${p.sku} ${p.brand}`.toLowerCase().includes(q.toLowerCase()))
  return (
    <>
      <div className="mb-4 flex flex-wrap gap-2">
        <label className="relative min-w-[220px] flex-1"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-black/40" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar por nombre, SKU, marca" className="input pl-9" /></label>
        <select value={cat} onChange={(e) => setCat(e.target.value)} className="input w-auto"><option value="">Todas las categorías</option>{categories.map((c) => <option key={c.id} value={c.id}>{c.es}</option>)}</select>
        <button onClick={() => setEdit(blank(cat || categories[0].id))} className="btn-primary py-2.5"><Plus size={18} /> Nuevo producto</button>
      </div>
      <div className="overflow-x-auto rounded-2xl bg-white ring-1 ring-black/5">
        <table className="w-full min-w-[820px] text-sm">
          <thead className="bg-selva-50 text-left text-xs uppercase tracking-wide text-black/55"><tr><th className="p-3">Producto</th><th>Categoría</th><th>Caja</th><th>Precio</th><th>Stock (cajas)</th><th>Estado</th><th className="p-3 text-right">Acciones</th></tr></thead>
          <tbody className="divide-y divide-black/5">
            {list.map((p) => {
              const pr = priceFor(p, offers)
              return (
                <tr key={p.id} className={!p.active ? 'opacity-50' : ''}>
                  <td className="p-3"><div className="flex items-center gap-3"><div className="h-11 w-11 shrink-0 overflow-hidden rounded-lg"><ProductArt p={p} className="[&_span]:text-2xl" /></div><div><p className="font-semibold">{p.name.es}</p><p className="text-xs text-black/45">{p.sku} · {p.brand}</p></div></div></td>
                  <td>{categories.find((c) => c.id === p.category)?.es}</td>
                  <td>{p.caseQty} {p.unit.es}</td>
                  <td>{money(pr.casePrice)}{pr.offer && <span className="ml-1 chip bg-chile-500 text-white">-{pr.offer.percent}%</span>}</td>
                  <td>
                    <div className="flex items-center gap-1">
                      <button onClick={() => adjustStock(p.id, -1)} className="grid h-7 w-7 place-items-center rounded-full bg-black/5 hover:bg-black/10"><Minus size={14} /></button>
                      <span className={`w-10 text-center font-bold ${p.stock === 0 ? 'text-chile-600' : p.stock <= 10 ? 'text-mango-600' : ''}`}>{p.stock}</span>
                      <button onClick={() => adjustStock(p.id, 1)} className="grid h-7 w-7 place-items-center rounded-full bg-black/5 hover:bg-black/10"><Plus size={14} /></button>
                      <button onClick={() => adjustStock(p.id, 10)} className="ml-1 rounded-full bg-selva-100 px-2 py-1 text-xs font-bold text-selva-800">+10</button>
                    </div>
                  </td>
                  <td><button onClick={() => upsertProduct({ ...p, active: !p.active })} className={`chip ${p.active ? 'bg-selva-100 text-selva-800' : 'bg-black/10'}`}>{p.active ? 'Visible' : 'Oculto'}</button></td>
                  <td className="p-3 text-right"><button onClick={() => setEdit(p)} className="mr-1 rounded-full p-2 hover:bg-black/5" aria-label="Editar"><Pencil size={16} /></button><ConfirmBtn msg="¿Eliminar?" onYes={() => deleteProduct(p.id)} className="rounded-full p-2 text-chile-600 hover:bg-chile-500/10"><Trash2 size={16} /></ConfirmBtn></td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      {edit && <Modal title={edit.id ? 'Editar producto' : 'Nuevo producto'} onClose={() => setEdit(null)}><ProductForm initial={edit} onClose={() => setEdit(null)} /></Modal>}
    </>
  )
}

function OffersAdmin() {
  const { offers, products, upsertOffer, deleteOffer } = useShop()
  const today = new Date().toISOString().slice(0, 10)
  const [edit, setEdit] = useState(null)
  const empty = { id: '', productId: products[0]?.id, percent: 10, titleEs: '', titleEn: '', start: today, end: new Date(Date.now() + 7 * 864e5).toISOString().slice(0, 10), active: true }
  const status = (o) => (!o.active ? ['Pausada', 'bg-black/10'] : o.end < today ? ['Vencida', 'bg-chile-500/15 text-chile-700'] : o.start > today ? ['Programada', 'bg-mango-300'] : ['Activa', 'bg-selva-100 text-selva-800'])
  return (
    <>
      <div className="mb-4 flex justify-between"><p className="text-sm text-black/55">Las ofertas activas se muestran en la portada, en /ofertas y con etiqueta en cada producto.</p><button onClick={() => setEdit(empty)} className="btn-primary py-2.5"><Plus size={18} /> Nueva oferta</button></div>
      <div className="grid gap-3 md:grid-cols-2">
        {offers.map((o) => {
          const p = products.find((x) => x.id === o.productId); const [l, c] = status(o)
          return (
            <div key={o.id} className="flex items-center gap-4 rounded-2xl bg-white p-4 ring-1 ring-black/5">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-chile-500 font-display text-xl font-extrabold text-white">-{o.percent}%</span>
              <div className="min-w-0 flex-1"><p className="font-bold">{o.titleEs || '—'}</p><p className="truncate text-sm text-black/55">{p?.name.es ?? 'Producto eliminado'}</p><p className="text-xs text-black/45">{o.start} → {o.end}</p></div>
              <span className={`chip ${c}`}>{l}</span>
              <button onClick={() => upsertOffer({ ...o, active: !o.active })} className="text-xs font-semibold underline">{o.active ? 'Pausar' : 'Activar'}</button>
              <button onClick={() => setEdit(o)} className="rounded-full p-2 hover:bg-black/5"><Pencil size={16} /></button>
              <ConfirmBtn msg="¿Eliminar?" onYes={() => deleteOffer(o.id)} className="rounded-full p-2 text-chile-600 hover:bg-chile-500/10"><Trash2 size={16} /></ConfirmBtn>
            </div>
          )
        })}
      </div>
      {edit && (
        <Modal title={edit.id ? 'Editar oferta' : 'Nueva oferta'} onClose={() => setEdit(null)}>
          <form onSubmit={(e) => { e.preventDefault(); upsertOffer({ ...edit, percent: +edit.percent }); setEdit(null) }} className="grid gap-3 sm:grid-cols-2">
            <label className="sm:col-span-2"><span className="label">Producto</span><select value={edit.productId} onChange={(e) => setEdit({ ...edit, productId: e.target.value })} className="input">{products.map((p) => <option key={p.id} value={p.id}>{p.name.es} ({p.sku})</option>)}</select></label>
            <label><span className="label">Título (ES)</span><input required value={edit.titleEs} onChange={(e) => setEdit({ ...edit, titleEs: e.target.value })} className="input" /></label>
            <label><span className="label">Title (EN)</span><input required value={edit.titleEn} onChange={(e) => setEdit({ ...edit, titleEn: e.target.value })} className="input" /></label>
            <label><span className="label">Descuento %</span><input type="number" min="1" max="90" value={edit.percent} onChange={(e) => setEdit({ ...edit, percent: e.target.value })} className="input" /></label>
            <label className="flex items-end gap-2 pb-2 text-sm font-semibold"><input type="checkbox" checked={edit.active} onChange={(e) => setEdit({ ...edit, active: e.target.checked })} className="accent-selva-600" /> Activa</label>
            <label><span className="label">Inicio</span><input type="date" value={edit.start} onChange={(e) => setEdit({ ...edit, start: e.target.value })} className="input" /></label>
            <label><span className="label">Fin</span><input type="date" min={edit.start} value={edit.end} onChange={(e) => setEdit({ ...edit, end: e.target.value })} className="input" /></label>
            <div className="flex justify-end gap-2 sm:col-span-2"><button type="button" onClick={() => setEdit(null)} className="btn-light">Cancelar</button><button className="btn-dark">Guardar oferta</button></div>
          </form>
        </Modal>
      )}
    </>
  )
}

const STATUSES = { nuevo: 'bg-mango-300', confirmado: 'bg-sky-200', preparando: 'bg-violet-200', listo: 'bg-selva-200', entregado: 'bg-selva-700 text-white', cancelado: 'bg-black/10' }
function Orders() {
  const { orders, setOrderStatus } = useShop()
  if (!orders.length) return <p className="rounded-2xl bg-white p-10 text-center text-black/50 ring-1 ring-black/5">Aún no hay pedidos. Los pedidos del sitio aparecerán aquí.</p>
  return (
    <div className="space-y-3">
      {orders.map((o) => (
        <details key={o.id} className="rounded-2xl bg-white p-4 ring-1 ring-black/5">
          <summary className="flex cursor-pointer flex-wrap items-center gap-3">
            <span className="font-mono font-bold">{o.id}</span><span className="text-sm">{o.customer.business} · {o.customer.name}</span>
            <span className="text-xs text-black/45">{new Date(o.createdAt).toLocaleString()}</span>
            <span className="ml-auto font-bold">{money(o.total)}</span>
            <select value={o.status} onClick={(e) => e.stopPropagation()} onChange={(e) => setOrderStatus(o.id, e.target.value)} className={`rounded-full px-3 py-1 text-xs font-bold ${STATUSES[o.status]}`}>{Object.keys(STATUSES).map((s) => <option key={s}>{s}</option>)}</select>
          </summary>
          <div className="mt-3 grid gap-4 border-t border-black/5 pt-3 text-sm md:grid-cols-2">
            <div><p>📞 <a href={`tel:${o.customer.phone}`}>{o.customer.phone}</a> {o.customer.email && <>· ✉️ {o.customer.email}</>}</p><p>{o.fulfillment === 'pickup' ? '🏪 Recoger en tienda' : `🚚 Entrega: ${o.address}`}</p>{o.notes && <p className="mt-1 text-black/60">📝 {o.notes}</p>}</div>
            <ul>{o.items.map((i) => <li key={i.id} className="flex justify-between"><span>{i.qty} × {i.name}</span><span>{money(i.qty * i.price)}</span></li>)}</ul>
          </div>
        </details>
      ))}
    </div>
  )
}

function SettingsAdmin() {
  const st = useShop()
  const s = st.settings
  const [f, setF] = useState(s)
  const [pin, setPin] = useState('')
  const [saved, setSaved] = useState(false)
  const [msg, setMsg] = useState('')
  const field = (k, label, type = 'text') => <label><span className="label">{label}</span><input type={type} value={f[k]} onChange={(e) => setF({ ...f, [k]: type === 'number' ? +e.target.value : e.target.value })} className="input" /></label>
  const area = (k, label) => <label className="sm:col-span-2"><span className="label">{label}</span><textarea rows={2} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} className="input" /></label>
  const exportJson = () => { const b = new Blob([JSON.stringify({ products: st.products, offers: st.offers, settings: st.settings }, null, 2)], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'mgb-catalogo.json'; a.click() }
  const importJson = (e) => { const file = e.target.files?.[0]; if (!file) return; file.text().then((t) => { try { st.importData(JSON.parse(t)); setMsg('✓ Catálogo importado.') } catch { setMsg('Archivo no válido.') } }) }
  return (
    <div className="space-y-6">
      <form onSubmit={(e) => { e.preventDefault(); st.updateSettings(f); setSaved(true); setTimeout(() => setSaved(false), 2000) }} className="card grid gap-4 p-6 sm:grid-cols-2">
        <h3 className="text-lg font-extrabold sm:col-span-2">Datos de la tienda</h3>
        {field('phone', 'Teléfono')}{field('whatsapp', 'WhatsApp (solo dígitos, con 1)')}{field('email', 'Correo')}{field('mapsUrl', 'Link de Google Maps')}
        {field('address', 'Dirección')}{field('city', 'Ciudad')}{field('state', 'Estado')}{field('zip', 'Código postal')}
        <div className="sm:col-span-2"><span className="label">Horario</span>
          {f.hours.map((h, i) => (
            <div key={i} className="mb-2 grid grid-cols-[1fr_1fr_1fr_auto] gap-2">
              <input value={h.dayEs} onChange={(e) => setF({ ...f, hours: f.hours.map((x, j) => (j === i ? { ...x, dayEs: e.target.value } : x)) })} className="input" placeholder="Días (ES)" />
              <input value={h.dayEn} onChange={(e) => setF({ ...f, hours: f.hours.map((x, j) => (j === i ? { ...x, dayEn: e.target.value } : x)) })} className="input" placeholder="Days (EN)" />
              <input value={h.time} onChange={(e) => setF({ ...f, hours: f.hours.map((x, j) => (j === i ? { ...x, time: e.target.value } : x)) })} className="input" placeholder="8:00 AM – 9:00 PM" />
              <button type="button" onClick={() => setF({ ...f, hours: f.hours.filter((_, j) => j !== i) })} className="text-chile-600"><X size={16} /></button>
            </div>
          ))}
          <button type="button" onClick={() => setF({ ...f, hours: [...f.hours, { dayEs: '', dayEn: '', time: '' }] })} className="text-sm font-semibold text-selva-700">+ Agregar fila</button>
        </div>
        <h3 className="mt-2 text-lg font-extrabold sm:col-span-2">Reglas de venta mayorista</h3>
        {field('minOrder', 'Pedido mínimo (USD)', 'number')}{field('deliveryRadius', 'Radio de entrega (millas)', 'number')}{field('deliveryFee', 'Costo de entrega (USD)', 'number')}{field('freeDeliveryOver', 'Entrega gratis desde (USD)', 'number')}
        <h3 className="mt-2 text-lg font-extrabold sm:col-span-2">Textos de la portada</h3>
        {area('announceEs', 'Barra de anuncio (ES)')}{area('announceEn', 'Announcement bar (EN)')}
        {area('heroTitleEs', 'Título principal (ES) — salto de línea = segunda línea en color')}{area('heroTitleEn', 'Hero title (EN)')}
        {area('heroSubEs', 'Subtítulo (ES)')}{area('heroSubEn', 'Subtitle (EN)')}
        <div className="flex items-center justify-end gap-3 sm:col-span-2">{saved && <span className="text-sm font-semibold text-selva-700">✓ Guardado</span>}<button className="btn-dark">Guardar ajustes</button></div>
      </form>
      <div className="card grid gap-4 p-6 sm:grid-cols-2">
        <div><h3 className="text-lg font-extrabold">Seguridad</h3><div className="mt-3 flex gap-2"><input value={pin} onChange={(e) => setPin(e.target.value)} placeholder="Nuevo PIN" className="input" /><button onClick={() => { if (pin.length >= 4) { st.setPin(pin); setPin(''); setMsg('✓ PIN actualizado') } }} className="btn-light">Cambiar</button></div></div>
        <div><h3 className="text-lg font-extrabold">Respaldo del catálogo</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            <button onClick={exportJson} className="btn-light py-2.5"><Download size={16} /> Exportar</button>
            <label className="btn-light cursor-pointer py-2.5"><Upload size={16} /> Importar<input type="file" accept="application/json" className="hidden" onChange={importJson} /></label>
            {msg && <p className="w-full text-sm font-semibold text-selva-700">{msg}</p>}
            <ConfirmBtn msg="Se perderán los cambios del catálogo. ¿Restaurar?" onYes={() => { st.resetDemo(); setF(useShop.getState().settings) }} className="btn-light py-2.5 text-chile-600"><RotateCcw size={16} /> Restaurar demo</ConfirmBtn>
          </div>
        </div>
      </div>
    </div>
  )
}

function Dashboard() {
  const { products, offers, orders } = useShop()
  const stats = useMemo(() => {
    const value = products.reduce((a, p) => a + p.stock * p.casePrice, 0)
    const low = products.filter((p) => p.stock <= 10)
    const today = new Date().toISOString().slice(0, 10)
    const active = offers.filter((o) => o.active && o.start <= today && o.end >= today).length
    const pending = orders.filter((o) => ['nuevo', 'confirmado', 'preparando'].includes(o.status)).length
    return { value, low, active, pending, cases: products.reduce((a, p) => a + p.stock, 0) }
  }, [products, offers, orders])
  const cards = [['Productos', products.length], ['Cajas en inventario', stats.cases], ['Valor del inventario', money(stats.value)], ['Ofertas activas', stats.active], ['Pedidos pendientes', stats.pending], ['Pedidos totales', orders.length]]
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">{cards.map(([l, v]) => <div key={l} className="card p-5"><p className="text-xs font-semibold uppercase tracking-wide text-black/50">{l}</p><p className="mt-1 font-display text-3xl font-extrabold">{v}</p></div>)}</div>
      <div className="card p-5">
        <h3 className="flex items-center gap-2 text-lg font-extrabold"><AlertTriangle className="text-mango-600" size={20} /> Stock bajo (≤ 10 cajas)</h3>
        <ul className="mt-3 divide-y divide-black/5">{stats.low.map((p) => <li key={p.id} className="flex justify-between py-2 text-sm"><span>{p.emoji} {p.name.es}</span><b className={p.stock === 0 ? 'text-chile-600' : 'text-mango-600'}>{p.stock}</b></li>)}</ul>
      </div>
    </div>
  )
}

export default function Admin() {
  useSeo({ title: 'Admin', description: 'Panel', path: '/admin' })
  const authed = useShop((s) => s.adminAuthed)
  const logout = useShop((s) => s.logout)
  const [tab, setTab] = useState('dash')
  if (!authed) return <Login />
  const tabs = [['dash', LayoutDashboard, 'Panel'], ['products', Package, 'Productos e inventario'], ['offers', BadgePercent, 'Ofertas'], ['orders', ClipboardList, 'Pedidos'], ['settings', Settings, 'Ajustes']]
  return (
    <section className="container-x py-8">
      <meta name="robots" content="noindex" />
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-extrabold">Administración</h1>
        <span className="chip bg-mango-300">Demo local</span>
        <Link to="/" className="ml-auto text-sm font-semibold underline">Ver sitio</Link>
        <button onClick={logout} className="btn-light py-2 text-sm"><LogOut size={16} /> Salir</button>
      </div>
      <div className="no-scrollbar mb-6 flex gap-2 overflow-x-auto">
        {tabs.map(([id, Icon, l]) => <button key={id} onClick={() => setTab(id)} className={`chip shrink-0 px-4 py-2.5 text-sm ${tab === id ? 'bg-selva-700 text-white' : 'bg-white ring-1 ring-black/10'}`}><Icon size={16} /> {l}</button>)}
      </div>
      {tab === 'dash' && <Dashboard />}
      {tab === 'products' && <Products />}
      {tab === 'offers' && <OffersAdmin />}
      {tab === 'orders' && <Orders />}
      {tab === 'settings' && <SettingsAdmin />}
    </section>
  )
}
