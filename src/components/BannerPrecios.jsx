import { useRef, useState } from 'react'
import { financiacion } from '../data/site'
import img1 from '../assets/kits/presupuesto-solar-1.webp'
import img2 from '../assets/kits/presupuesto-solar-2.webp'
import img3 from '../assets/kits/presupuesto-solar-3.webp'

// Para cambiar las imágenes, reemplazá los archivos de src/assets/kits/ (mismo nombre, 900 px de ancho).
const imagenes = [
  { src: img1, alt: 'Opciones 1 y 2: Backup básico USD 1.280 y Hogar chico 4,5 kW USD 3.540, con cuotas fijas en pesos' },
  { src: img2, alt: 'Opciones 3 y 4: Hogar familiar completo 6,2 kW USD 5.980 y Negocio o familia grande 10 kW USD 6.440, con cuotas' },
  { src: img3, alt: 'Opciones 5 y 6: trifásico Ecológica 8,2 kW USD 9.800 y trifásico Deye 10 kW USD 11.870, con cuotas' },
]

// Banner superior: lo primero que se ve al entrar. Muestra las 3 imágenes de precios y financiación.
export default function BannerPrecios() {
  const dialogo = useRef(null)
  const [abierta, setAbierta] = useState(0)

  const abrir = (i) => {
    setAbierta(i)
    dialogo.current?.showModal()
  }

  return (
    <section className="precios-banner" aria-labelledby="titulo-precios">
      <div className="container">
        <div className="precios-banner__texto">
          <h2 id="titulo-precios">¿Cuánto sale instalar paneles solares y cómo lo pagás?</h2>
          <p>
            Sistemas llave en mano desde <strong>USD 1.280</strong>. {financiacion} Tocá una imagen para verla grande.
          </p>
        </div>
        <div className="precios-banner__tira">
          {imagenes.map((im, i) => (
            <button key={im.src} type="button" className="precios-banner__img" onClick={() => abrir(i)} aria-label={`Ver grande: ${im.alt}`}>
              <img src={im.src} alt={im.alt} width="900" height="1600" loading={i === 0 ? 'eager' : 'lazy'} />
            </button>
          ))}
        </div>
        <p className="precios-banner__aviso">Los precios pueden variar sin previo aviso.</p>
      </div>

      <dialog ref={dialogo} className="visor" onClick={(e) => e.target === dialogo.current && dialogo.current.close()}>
        <img src={imagenes[abierta].src} alt={imagenes[abierta].alt} />
        <div className="visor__barra">
          <button type="button" onClick={() => setAbierta((abierta + 2) % 3)} aria-label="Anterior">‹</button>
          <span>{abierta + 1} / 3</span>
          <button type="button" onClick={() => setAbierta((abierta + 1) % 3)} aria-label="Siguiente">›</button>
          <button type="button" onClick={() => dialogo.current.close()} aria-label="Cerrar">✕</button>
        </div>
      </dialog>
    </section>
  )
}
