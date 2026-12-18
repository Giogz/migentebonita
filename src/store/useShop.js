import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { products as seedProducts, offers as seedOffers, settings as seedSettings, categories as seedCats } from '../data/seed'

const safeStorage = {
  getItem: (k) => { try { return localStorage.getItem(k) } catch { return null } },
  setItem: (k, v) => { try { localStorage.setItem(k, v) } catch { /* cuota llena o bloqueado */ } },
  removeItem: (k) => { try { localStorage.removeItem(k) } catch { /* noop */ } },
}

const uid = (p) => `${p}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`
const initialLang = () => {
  try {
    const q = new URLSearchParams(window.location.search).get('lang')
    if (q === 'en' || q === 'es') return q
    return navigator.language?.startsWith('es') ? 'es' : 'es'
  } catch { return 'es' }
}

export const useShop = create(
  persist(
    (set, get) => ({
      lang: initialLang(),
      products: seedProducts,
      categories: seedCats,
      offers: seedOffers,
      settings: seedSettings,
      orders: [],
      cart: {}, // { productId: cases }
      cartOpen: false,
      adminAuthed: false,
      adminPin: '1234',
      toast: null,

      setLang: (lang) => { set({ lang }); try { document.documentElement.lang = lang } catch { /* noop */ } },
      notify: (msg) => { set({ toast: { msg, id: Date.now() } }); setTimeout(() => { if (get().toast?.msg === msg) set({ toast: null }) }, 2200) },

      // Carrito
      openCart: (v = true) => set({ cartOpen: v }),
      addToCart: (id, n = 1) => {
        const p = get().products.find((x) => x.id === id)
        if (!p) return
        const cur = get().cart[id] || 0
        const next = Math.min(Math.max(cur + n, 0), p.stock)
        const cart = { ...get().cart }
        if (next <= 0) delete cart[id]; else cart[id] = Math.max(next, p.minCases || 1)
        set({ cart })
      },
      setQty: (id, q) => {
        const p = get().products.find((x) => x.id === id)
        const cart = { ...get().cart }
        const v = Math.min(Math.max(parseInt(q, 10) || 0, 0), p?.stock ?? 0)
        if (v <= 0) delete cart[id]; else cart[id] = v
        set({ cart })
      },
      clearCart: () => set({ cart: {} }),

      placeOrder: (order) => {
        const id = `MGB-${new Date().toISOString().slice(2, 10).replace(/-/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`
        // descuenta inventario
        const products = get().products.map((p) => (order.items.find((i) => i.id === p.id) ? { ...p, stock: Math.max(0, p.stock - order.items.find((i) => i.id === p.id).qty) } : p))
        set({ orders: [{ ...order, id, createdAt: new Date().toISOString(), status: 'nuevo' }, ...get().orders], products, cart: {} })
        return id
      },

      // Admin
      login: (pin) => { const ok = pin === get().adminPin; set({ adminAuthed: ok }); return ok },
      logout: () => set({ adminAuthed: false }),
      setPin: (adminPin) => set({ adminPin }),
      upsertProduct: (p) => {
        const exists = get().products.some((x) => x.id === p.id)
        set({ products: exists ? get().products.map((x) => (x.id === p.id ? p : x)) : [{ ...p, id: uid('p') }, ...get().products] })
      },
      deleteProduct: (id) => set({ products: get().products.filter((x) => x.id !== id), offers: get().offers.filter((o) => o.productId !== id) }),
      adjustStock: (id, d) => set({ products: get().products.map((x) => (x.id === id ? { ...x, stock: Math.max(0, x.stock + d) } : x)) }),
      upsertOffer: (o) => {
        const exists = get().offers.some((x) => x.id === o.id)
        set({ offers: exists ? get().offers.map((x) => (x.id === o.id ? o : x)) : [{ ...o, id: uid('o') }, ...get().offers] })
      },
      deleteOffer: (id) => set({ offers: get().offers.filter((x) => x.id !== id) }),
      setOrderStatus: (id, status) => set({ orders: get().orders.map((o) => (o.id === id ? { ...o, status } : o)) }),
      updateSettings: (patch) => set({ settings: { ...get().settings, ...patch } }),
      importData: (data) => set({ products: data.products ?? get().products, offers: data.offers ?? get().offers, settings: { ...get().settings, ...(data.settings || {}) } }),
      resetDemo: () => set({ products: seedProducts, offers: seedOffers, settings: seedSettings, cart: {} }),
    }),
    {
      name: 'mgb-store-v1',
      version: 2,
      // v1 → v2: el sitio pasa de "solo mayoreo" a "supermercado para todos + pedidos por caja en línea".
      // Solo se reemplazan los textos de portada que sigan con el valor viejo de fábrica; productos, ofertas y pedidos no se tocan.
      migrate: (state) => {
        const keys = ['announceEs', 'announceEn', 'heroTitleEs', 'heroTitleEn', 'heroSubEs', 'heroSubEn']
        const looksOld = (v) => typeof v === 'string' && /(al por mayor|wholesale|por caja\.$|by the case\.$)/i.test(v)
        if (state?.settings) keys.forEach((k) => { if (looksOld(state.settings[k])) state.settings[k] = seedSettings[k] })
        if (Array.isArray(state?.offers)) state.offers = state.offers.map((o) => (o.titleEs === 'Limpieza al mayor' ? { ...o, titleEs: 'Limpieza por caja', titleEn: 'Cleaning by the case' } : o))
        return state
      },
      storage: createJSONStorage(() => safeStorage),
      partialize: (s) => ({ lang: s.lang, products: s.products, offers: s.offers, settings: s.settings, orders: s.orders, cart: s.cart, adminPin: s.adminPin }),
    },
  ),
)

// ---- Precios ----
const today = () => new Date().toISOString().slice(0, 10)
export const activeOffer = (offers, productId) =>
  offers.find((o) => o.active && o.productId === productId && o.start <= today() && o.end >= today())

export function priceFor(p, offers, qty = 1) {
  const off = activeOffer(offers, p.id)
  const base = off ? p.casePrice * (1 - off.percent / 100) : p.casePrice
  const tier = [...(p.tiers || [])].sort((a, b) => b.min - a.min).find((t) => qty >= t.min)
  const unitCase = tier ? base * (1 - tier.off / 100) : base
  return { casePrice: base, finalCase: unitCase, original: p.casePrice, offer: off, tier, perUnit: unitCase / p.caseQty }
}

export function cartSummary(state) {
  const items = Object.entries(state.cart)
    .map(([id, qty]) => {
      const p = state.products.find((x) => x.id === id)
      if (!p) return null
      const pr = priceFor(p, state.offers, qty)
      return { p, qty, pr, line: pr.finalCase * qty, lineNoTier: pr.casePrice * qty }
    })
    .filter(Boolean)
  const subtotal = items.reduce((a, i) => a + i.line, 0)
  const volumeSaved = items.reduce((a, i) => a + (i.lineNoTier - i.line), 0)
  const cases = items.reduce((a, i) => a + i.qty, 0)
  return { items, subtotal, volumeSaved, cases }
}
