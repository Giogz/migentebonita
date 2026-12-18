import { BrowserRouter, HashRouter, Routes, Route } from 'react-router-dom'
import { lazy, Suspense, useEffect } from 'react'
import Layout from './components/Layout'
import Home from './pages/Home'
import { Catalog, Product, Offers, Checkout, Visit, Faq, NotFound } from './pages/Shop'
import { useShop } from './store/useShop'

const Admin = lazy(() => import('./pages/Admin'))
// Producción: BrowserRouter (URLs limpias para SEO). Vista previa estática: HashRouter (VITE_HASH=1).
const Router = import.meta.env.VITE_HASH === '1' ? HashRouter : BrowserRouter

export default function App() {
  const lang = useShop((s) => s.lang)
  useEffect(() => { document.documentElement.lang = lang }, [lang])
  return (
    <Router basename={import.meta.env.VITE_HASH === '1' ? undefined : import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="tienda" element={<Catalog />} />
          <Route path="tienda/:cat" element={<Catalog />} />
          <Route path="producto/:slug" element={<Product />} />
          <Route path="ofertas" element={<Offers />} />
          <Route path="pedido" element={<Checkout />} />
          <Route path="visitanos" element={<Visit />} />
          <Route path="preguntas" element={<Faq />} />
          <Route path="admin" element={<Suspense fallback={<div className="p-20 text-center">…</div>}><Admin /></Suspense>} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Router>
  )
}
