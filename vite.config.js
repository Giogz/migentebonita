import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// VITE_HASH=1 → build de vista previa con rutas relativas (sirve desde cualquier carpeta).
export default defineConfig(() => ({
  base: process.env.VITE_HASH === '1' ? './' : (process.env.VITE_BASE || '/'),
  plugins: [react()],
}))
