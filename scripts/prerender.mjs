// Genera un HTML estático por página (contenido completo + meta tags + datos estructurados),
// el sitemap.xml y el robots.txt. Se ejecuta después de "vite build" (ver package.json).
import { mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { SITE_URL, tracking } from '../seo.config.js'

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(raiz, 'dist')
const ssr = join(raiz, 'dist-ssr')
const { render, paginas, site, preguntas } = await import(pathToFileURL(join(ssr, 'entry-server.js')).href)

const plantilla = readFileSync(join(dist, 'index.html'), 'utf8')
const hoy = new Date().toISOString().slice(0, 10)
const url = (ruta) => SITE_URL + ruta
const imagen = url('/og-ecoenergy.jpg')
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const jsonLd = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`

const negocio = {
  '@type': 'HomeAndConstructionBusiness',
  '@id': url('/#negocio'),
  name: site.nombre,
  description: 'Instalación de paneles solares y sistemas on-grid, híbridos con baterías y off-grid.',
  url: url('/'),
  image: imagen,
  logo: url('/apple-touch-icon.png'),
  telephone: '+' + site.whatsapp,
  address: { '@type': 'PostalAddress', addressLocality: site.ciudad, addressRegion: site.provincia, addressCountry: 'AR' },
  areaServed: ['Rosario', 'Funes', 'Roldán'].map((n) => ({ '@type': 'City', name: n })),
  sameAs: [`https://www.instagram.com/${site.instagram}/`],
  contactPoint: { '@type': 'ContactPoint', telephone: '+' + site.whatsapp, contactType: 'sales', availableLanguage: 'es' },
}

function datosEstructurados(p) {
  const faqs = p.tipo === 'inicio' ? preguntas : p.faqs
  const grafo = [
    negocio,
    { '@type': 'WebSite', '@id': url('/#sitio'), url: url('/'), name: site.nombre, inLanguage: 'es-AR' },
    {
      '@type': 'WebPage', '@id': url(p.ruta), url: url(p.ruta), name: p.titulo, description: p.descripcion,
      isPartOf: { '@id': url('/#sitio') }, about: { '@id': url('/#negocio') }, inLanguage: 'es-AR',
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.p, acceptedAnswer: { '@type': 'Answer', text: f.r } })),
    },
  ]
  if (p.tipo !== 'inicio') {
    grafo.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: url('/') },
        { '@type': 'ListItem', position: 2, name: p.etiqueta, item: url(p.ruta) },
      ],
    })
    grafo.push({
      '@type': 'Service', name: p.etiqueta, description: p.descripcion, provider: { '@id': url('/#negocio') },
      areaServed: p.ciudad ? { '@type': 'City', name: p.ciudad } : negocio.areaServed,
      serviceType: 'Instalación de energía solar',
    })
  }
  return jsonLd({ '@context': 'https://schema.org', '@graph': grafo })
}

function cabecera(p, { noindex = false } = {}) {
  return [
    `<link rel="canonical" href="${url(p.ruta)}" />`,
    noindex ? '<meta name="robots" content="noindex" />' : '<meta name="robots" content="index, follow, max-image-preview:large" />',
    '<meta property="og:type" content="website" />',
    '<meta property="og:locale" content="es_AR" />',
    `<meta property="og:site_name" content="${esc(site.nombre)}" />`,
    `<meta property="og:title" content="${esc(p.titulo)}" />`,
    `<meta property="og:description" content="${esc(p.descripcion)}" />`,
    `<meta property="og:url" content="${url(p.ruta)}" />`,
    `<meta property="og:image" content="${imagen}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    tracking.searchConsole ? `<meta name="google-site-verification" content="${esc(tracking.searchConsole)}" />` : '',
    datosEstructurados(p),
  ].filter(Boolean).join('\n    ')
}

function pagina(p, opciones) {
  return plantilla
    .replace(/<title>.*?<\/title>/s, `<title>${esc(p.titulo)}</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(p.descripcion)}" />`)
    .replace('<!--seo-->', cabecera(p, opciones))
    .replace('<div id="root"><!--app--></div>', `<div id="root" data-ruta="${p.ruta}">${render(p.ruta)}</div>`)
}

for (const p of paginas) {
  const archivo = join(dist, p.ruta, 'index.html')
  mkdirSync(dirname(archivo), { recursive: true })
  writeFileSync(archivo, pagina(p))
}

// 404: GitHub Pages la muestra para cualquier dirección inexistente
const inicio = paginas[0]
writeFileSync(join(dist, '404.html'), pagina({ ...inicio, titulo: 'Página no encontrada | Ecoenergy' }, { noindex: true }))

writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    paginas
      .map((p) => `  <url><loc>${url(p.ruta)}</loc><lastmod>${hoy}</lastmod><priority>${p.tipo === 'inicio' ? '1.0' : '0.8'}</priority></url>`)
      .join('\n') +
    '\n</urlset>\n',
)
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${url('/sitemap.xml')}\n`)

rmSync(ssr, { recursive: true, force: true })
console.log(`Prerender listo: ${paginas.length} páginas para ${SITE_URL}`)
