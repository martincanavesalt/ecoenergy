import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { BASE_PATH, SITE_URL, tracking } from './seo.config.js'

// La base sale de SITE_URL: "/" con dominio propio, "/ecoenergy/" en GitHub Pages.
// Hace falta una base absoluta porque el sitio tiene páginas en subcarpetas.
export default defineConfig({
  plugins: [react()],
  base: BASE_PATH,
  define: {
    __SITE_URL__: JSON.stringify(SITE_URL),
    __TRACKING__: JSON.stringify(tracking),
  },
})
