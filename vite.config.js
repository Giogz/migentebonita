import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// VITE_HASH=1 → vista previa con rutas relativas. VITE_BASE / VITE_SITE_URL los pone el workflow de GitHub Pages.
const SITE_URL = (process.env.VITE_SITE_URL || 'https://migentebonitamarket.com').replace(/\/$/, '')

export default defineConfig(() => ({
  base: process.env.VITE_HASH === '1' ? './' : (process.env.VITE_BASE || '/'),
  define: { 'import.meta.env.VITE_SITE_URL': JSON.stringify(SITE_URL) },
  plugins: [react(), { name: 'site-url', transformIndexHtml: (html) => html.replaceAll('%VITE_SITE_URL%', SITE_URL) }],
}))
