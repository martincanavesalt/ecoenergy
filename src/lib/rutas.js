// Arma links internos respetando la carpeta base (/ con dominio propio, /ecoenergy/ en GitHub Pages)
const BASE = import.meta.env.BASE_URL

export const enlace = (ruta = '/') => BASE + ruta.replace(/^\//, '')

// Ruta actual a partir de la URL del navegador (sin la carpeta base)
export function rutaActual() {
  const p = window.location.pathname
  const sinBase = p.startsWith(BASE) ? '/' + p.slice(BASE.length) : p
  return sinBase.endsWith('/') ? sinBase : sinBase + '/'
}
