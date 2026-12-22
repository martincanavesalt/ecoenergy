/* global __TRACKING__ */
// Medición de Google Ads, Google Analytics 4 y píxel de Meta.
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
  if (cfg.metaPixelId) iniciarMeta(cfg.metaPixelId)
  const ids = [cfg.googleAdsId, cfg.ga4Id].filter(Boolean)
  if (!ids.length && !cfg.metaPixelId) return

  if (ids.length) {
    const s = document.createElement('script')
    s.async = true
    s.src = `https://www.googletagmanager.com/gtag/js?id=${ids[0]}`
    document.head.appendChild(s)

    window.gtag = gtag
    gtag('js', new Date())
    ids.forEach((id) => gtag('config', id))
  }

  // Un solo escucha para todos los links: WhatsApp, teléfono y calculadora
  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('a[href]')
    if (!a) return
    const href = a.getAttribute('href')
    if (a.dataset.evento === 'quiero-equipo') registrar('equipo', { kit: a.dataset.kit, pago: a.dataset.pago })
    else if (href.includes('wa.me/') || href.includes('api.whatsapp.com')) registrar('whatsapp', { ubicacion: a.dataset.ubicacion || 'sitio' })
    else if (href.startsWith('tel:')) registrar('llamada')
    else if (a.dataset.evento === 'calculadora') registrar('calculadora')
  })
}

const conversiones = {
  whatsapp: cfg.conversionWhatsapp,
  formulario: cfg.conversionFormulario,
  llamada: cfg.conversionLlamada,
  // Sin etiqueta propia, el botón "Quiero este equipo" cuenta como conversión de WhatsApp
  equipo: cfg.conversionEquipo || cfg.conversionWhatsapp,
}

// Píxel de Meta: el código oficial de Meta, escrito más corto. Cuenta las visitas (PageView).
function iniciarMeta(id) {
  if (window.fbq) return
  const fbq = (window.fbq = function () {
    if (fbq.callMethod) fbq.callMethod.apply(fbq, arguments)
    else fbq.queue.push(arguments)
  })
  window._fbq = fbq
  fbq.push = fbq
  fbq.loaded = true
  fbq.version = '2.0'
  fbq.queue = []
  const s = document.createElement('script')
  s.async = true
  s.src = 'https://connect.facebook.net/en_US/fbevents.js'
  document.head.appendChild(s)
  fbq('init', id)
  fbq('track', 'PageView')
}

// Eventos de Meta para cada acción
const eventosMeta = { whatsapp: 'Contact', llamada: 'Contact', formulario: 'Lead', equipo: 'Lead' }

// Registra una acción. tipo: 'whatsapp' | 'formulario' | 'llamada' | 'calculadora' | 'equipo'
export function registrar(tipo, datos = {}) {
  if (typeof window === 'undefined') return
  if (window.fbq && eventosMeta[tipo]) {
    window.fbq('track', eventosMeta[tipo], tipo === 'equipo' ? { content_name: `Opción ${datos.kit}`, content_category: datos.pago } : {})
  }
  if (!window.gtag) return
  const etiqueta = conversiones[tipo]
  if (cfg.googleAdsId && etiqueta) {
    window.gtag('event', 'conversion', { send_to: `${cfg.googleAdsId}/${etiqueta}` })
  }
  if (cfg.ga4Id) {
    const evento = tipo === 'calculadora' ? 'abrir_calculadora' : tipo === 'equipo' ? 'quiero_este_equipo' : 'generate_lead'
    window.gtag('event', evento, { metodo: tipo, ...datos })
  }
}
