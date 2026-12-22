import { kits, recargoCuotas, panelExtra, solar } from '../data/site'

export const planes = [6, 12, 24]

const numero = new Intl.NumberFormat('es-AR', { maximumFractionDigits: 0 })
export const fmt = (n) => numero.format(Math.round(n))
export const usd = (n) => `USD ${fmt(n)}`
export const pesos = (n) => `$${fmt(n)}`

// kWh que genera 1 kWp en un bimestre con los supuestos de src/data/site.js (≈ 216)
export const kwhPorKwpBimestre = solar.horasSol * solar.rendimiento * 60

export const kwp = (kit, paneles = kit.paneles) => ((paneles || 0) * kit.panelW) / 1000

// Precio en efectivo del armado. extra = paneles sumados; litio = upgrade del sistema 2.
export function precioEfectivo(kit, { extra = 0, litio = false } = {}) {
  let total = kit.precio
  if (litio && kit.upgradeLitio) total += kit.upgradeLitio
  if (extra > 0 && panelExtra.precioUSD) total += extra * panelExtra.precioUSD
  return total
}

// Valor de cada cuota. Usa la cuota cargada del sistema y suma el recargo sobre lo agregado.
export function valorCuota(kit, n, opciones = {}) {
  const base = kit.cuotas?.[n] ?? kit.precio * recargoCuotas[n]
  const agregado = precioEfectivo(kit, opciones) - kit.precio
  return base + agregado * recargoCuotas[n]
}

export const extraSinPrecio = (extra) => extra > 0 && !panelExtra.precioUSD

// Sugiere el sistema que cubre cerca de la mitad del consumo bimestral (lo que promete la web: hasta 50% menos).
export function sugerirKit(kwhBimestre, trifasico = false) {
  if (!kwhBimestre) return null
  const necesario = (kwhBimestre * solar.coberturaObjetivo) / kwhPorKwpBimestre // kWp
  const candidatos = kits.filter((k) => k.paneles && k.fase === (trifasico ? 'tri' : 'mono'))
  if (!trifasico) {
    // El 3 y el 4 tienen los mismos paneles: el 4 (inverter 10 kW) para consumos grandes
    if (necesario <= kwp(kits[1])) return kits[1]
    if (kwhBimestre <= 1400) return kits[2]
    return kits[3]
  }
  return candidatos.find((k) => kwp(k) >= necesario) || candidatos[candidatos.length - 1]
}

// Porcentaje del consumo que cubre la generación estimada (tope 100)
export function cobertura(kit, paneles, kwhBimestre) {
  if (!kwhBimestre || !paneles) return null
  return Math.min(100, Math.round((kwp(kit, paneles) * kwhPorKwpBimestre * 100) / kwhBimestre))
}
