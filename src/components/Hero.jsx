import { site, waLink } from '../data/site'
import CalculadoraHero from './CalculadoraHero'

// Sin "pagina" muestra la portada; con "pagina" usa el título y la intro de esa página de servicio o zona.
export default function Hero({ pagina }) {
  const mensaje = pagina?.etiqueta
    ? `Hola Ecoenergy! Quiero pedir un presupuesto (${pagina.etiqueta}).`
    : undefined
  return (
    <section id="inicio" className="hero">
      <div className="container hero__inner">
        <CalculadoraHero />

        <div>
          <p className="etiqueta">{pagina?.etiqueta || `Paneles solares en ${site.zona}`}</p>
          {pagina?.h1 ? (
            <h1>{pagina.h1}</h1>
          ) : (
            <h1>
              ¿Cuánto sale instalar paneles solares en Rosario, Funes y Roldán?
              <br />
              <span className="resaltado">Desde USD 1.280, en efectivo o en cuotas.</span>
            </h1>
          )}
          <p className="hero__texto">
            {pagina?.intro || (
              <>
                Cargá cuánto pagaste de luz y cuántos kWh consumiste: te sugerimos el equipo y te mostramos el precio en efectivo
                o en <strong>6, 12 o 24 cuotas fijas en pesos</strong>. Llave en mano y con respaldo ante cortes. Bajá hasta un 50% tu factura.
              </>
            )}
          </p>
          <div className="hero__acciones">
            <a className="btn" href={waLink(mensaje)} target="_blank" rel="noreferrer" data-ubicacion="hero">
              Pedir presupuesto por WhatsApp
            </a>
            <a className="btn btn--borde" href="#sistemas">
              Ver los 6 sistemas con precio
            </a>
          </div>
          <p className="hero__nota">Cuotas fijas en pesos con tarjeta de crédito, todos los bancos · Los precios pueden variar sin previo aviso</p>
        </div>

      </div>
    </section>
  )
}
