import { site, waLink } from '../data/site'

// Sin "pagina" muestra la portada; con "pagina" usa el título y la intro de esa página de servicio o zona.
export default function Hero({ pagina }) {
  const mensaje = pagina?.etiqueta
    ? `Hola Ecoenergy! Quiero pedir un presupuesto (${pagina.etiqueta}).`
    : undefined
  return (
    <section id="inicio" className="hero">
      <div className="container hero__inner">
        <div>
          <p className="etiqueta">{pagina?.etiqueta || `Paneles solares en ${site.zona}`}</p>
          {pagina?.h1 ? (
            <h1>{pagina.h1}</h1>
          ) : (
            <h1>
              Paneles solares en Rosario, Funes y Roldán.
              <br />
              <span className="resaltado">El sol ya está en tu techo.</span>
            </h1>
          )}
          <p className="hero__texto">
            {pagina?.intro || (
              <>
                Diseñamos e instalamos sistemas de energía solar on-grid, híbridos con baterías y off-grid. Bajá hasta un 50% tu
                factura de luz. Presupuesto y proyecto <strong>sin cargo</strong>.
              </>
            )}
          </p>
          <div className="hero__acciones">
            <a className="btn" href={waLink(mensaje)} target="_blank" rel="noreferrer" data-ubicacion="hero">
              Pedir presupuesto por WhatsApp
            </a>
            <a className="btn btn--borde" href={site.calculadora} target="_blank" rel="noopener" data-evento="calculadora">
              Calculá tu ahorro
            </a>
          </div>
          <p className="hero__nota">Cuotas fijas en pesos con tarjeta · Instalación llave en mano</p>
        </div>

        <PanelIlustracion />
      </div>
    </section>
  )
}

// Ilustración en SVG: un sol y una grilla de paneles (sin imágenes externas)
function PanelIlustracion() {
  const celdas = []
  for (let fila = 0; fila < 3; fila++) {
    for (let col = 0; col < 4; col++) {
      celdas.push(
        <rect key={`${fila}-${col}`} x={40 + col * 62} y={150 + fila * 42} width="56" height="36" rx="3" className="celda" />,
      )
    }
  }
  return (
    <svg className="hero__ilustracion" viewBox="0 0 330 320" role="img" aria-label="Sol sobre paneles solares">
      <circle cx="250" cy="70" r="38" className="sol" />
      {[...Array(12)].map((_, i) => {
        const a = (i * Math.PI) / 6
        return (
          <line key={i} x1={250 + Math.cos(a) * 50} y1={70 + Math.sin(a) * 50}
            x2={250 + Math.cos(a) * 64} y2={70 + Math.sin(a) * 64} className="rayo" />
        )
      })}
      <g transform="skewX(-12) translate(40 0)">{celdas}</g>
      <rect x="120" y="278" width="10" height="30" className="soporte" />
      <rect x="230" y="278" width="10" height="30" className="soporte" />
    </svg>
  )
}
