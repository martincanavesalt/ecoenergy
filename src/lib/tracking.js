/* global __TRACKING__ */
// Medición de Google Ads y Google Analytics 4.
// Si no hay IDs cargados en seo.config.js no se carga nada (el sitio funciona igual).
const cfg = typeof __TRACKING__ !== 'undefined' ? __TRACKING__ : {}

let iniciado = false

function gtag() {
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push(arguments)
}

export function iniciarTracking() {
  if (iniciado || typeof window === 'undefined') return
  iniciado = true
  const ids = [cfg.googleAdsId, cfg.ga4Id].filter(Boolean)
  if (!ids.length) return

  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${ids[0]}`
  document.head.appendChild(s)

  window.gtag = gtag
  gtag('js', new Date())
  ids.forEach((id) => gtag('config', id))

  // Un solo escucha para todos los links: WhatsApp, teléfono y calculadora
  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('a[href]')
    if (!a) return
    const href = a.getAttribute('href')
    if (href.includes('wa.me/') || href.includes('api.whatsapp.com')) registrar('whatsapp', { ubicacion: a.dataset.ubicacion || 'sitio' })
    else if (href.startsWith('tel:')) registrar('llamada')
    else if (a.dataset.evento === 'calculadora') registrar('calculadora')
  })
}

const conversiones = {
  whatsapp: cfg.conversionWhatsapp,
  formulario: cfg.conversionFormulario,
  llamada: cfg.conversionLlamada,
}

// Registra una acción. tipo: 'whatsapp' | 'formulario' | 'llamada' | 'calculadora'
export function registrar(tipo, datos = {}) {
  if (typeof window === 'undefined' || !window.gtag) return
  const etiqueta = conversiones[tipo]
  if (cfg.googleAdsId && etiqueta) {
    window.gtag('event', 'conversion', { send_to: `${cfg.googleAdsId}/${etiqueta}` })
  }
  if (cfg.ga4Id) {
    const evento = tipo === 'calculadora' ? 'abrir_calculadora' : 'generate_lead'
    window.gtag('event', evento, { metodo: tipo, ...datos })
  }
}
