// Configuración de SEO y medición. Se lee al compilar (vite.config.js y scripts/prerender.mjs).
//
// SITE_URL: dirección pública del sitio, sin barra final. Define las URLs canónicas, el sitemap
//   y la carpeta base de los archivos. En GitHub Actions se toma de deploy.yml.
//   - Con el dominio propio: https://www.ecoenergyarg.com
//   - Para probar en GitHub Pages sin dominio: https://martincanavesalt.github.io/ecoenergy
//
// Google Ads / Analytics: dejá vacío lo que todavía no tengas. Los IDs salen de Google Ads >
//   Objetivos > Conversiones (formato AW-123456789 y una etiqueta tipo AbC-dEfGhIjK).
export const SITE_URL = (process.env.SITE_URL || 'https://www.ecoenergyarg.com').replace(/\/$/, '')

export const BASE_PATH = new URL(SITE_URL + '/').pathname

export const tracking = {
  googleAdsId: process.env.VITE_GOOGLE_ADS_ID || '',
  // Etiqueta de la conversión "Contacto por WhatsApp" (clics en cualquier botón de WhatsApp)
  conversionWhatsapp: process.env.VITE_GOOGLE_ADS_CONV_WHATSAPP || '',
  // Etiqueta de la conversión "Formulario de presupuesto"
  conversionFormulario: process.env.VITE_GOOGLE_ADS_CONV_FORM || '',
  // Etiqueta de la conversión "Llamada" (clics en el teléfono)
  conversionLlamada: process.env.VITE_GOOGLE_ADS_CONV_LLAMADA || '',
  // Etiqueta de la conversión "Quiero este equipo" (botón de la calculadora del inicio). Opcional:
  // si está vacía, esos clics igual cuentan como conversión de WhatsApp.
  conversionEquipo: process.env.VITE_GOOGLE_ADS_CONV_EQUIPO || '',
  // Píxel de Meta (Facebook / Instagram), solo el número. Opcional.
  metaPixelId: process.env.VITE_META_PIXEL_ID || '',
  // Google Analytics 4 (opcional), formato G-XXXXXXX
  ga4Id: process.env.VITE_GA4_ID || '',
  // Google Search Console: código de verificación por meta tag (opcional)
  searchConsole: process.env.GOOGLE_SITE_VERIFICATION || '',
}
