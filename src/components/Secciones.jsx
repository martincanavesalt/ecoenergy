import { useState } from 'react'
import { beneficios, servicios, pasos, site, waLink, destacados, kits, financiacion, avisoPrecios, reelTestimonio, localidades } from '../data/site'
import { planes, usd, valorCuota } from '../lib/precios'
import { paginas } from '../data/paginas'
import { enlace } from '../lib/rutas'
import { registrar } from '../lib/tracking'

const anio = new Date().getFullYear()

export function Beneficios() {
  return (
    <section className="seccion">
      <div className="container">
        <h2>¿Por qué pasarte a la energía solar?</h2>
        <div className="grilla grilla--4">
          {beneficios.map((b) => (
            <article key={b.titulo} className="tarjeta">
              <span className="tarjeta__icono" aria-hidden="true">{b.icono}</span>
              <h3>{b.titulo}</h3>
              <p>{b.texto}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Servicios() {
  return (
    <section id="servicios" className="seccion seccion--alt">
      <div className="container">
        <h2>Servicios</h2>
        <p className="subtitulo">Cada instalación se diseña según tu consumo, tu techo y tu presupuesto.</p>
        <div className="grilla grilla--2">
          {servicios.map((s) => (
            <article key={s.titulo} className="tarjeta tarjeta--servicio">
              <h3>{s.titulo}</h3>
              <p>{s.texto}</p>
              <p className="ideal">Ideal para: {s.ideal}</p>
              {s.ruta && (
                <a className="mas" href={enlace(s.ruta)}>
                  Más sobre {s.titulo.split(' (')[0].toLowerCase()} →
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ComoTrabajamos() {
  return (
    <section id="como-trabajamos" className="seccion seccion--alt">
      <div className="container">
        <h2>Cómo trabajamos</h2>
        <ol className="pasos">
          {pasos.map((p, i) => (
            <li key={p.titulo} className="paso">
              <span className="paso__num">{i + 1}</span>
              <h3>{p.titulo}</h3>
              <p>{p.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Calculadora() {
  return (
    <section id="calculadora" className="seccion">
      <div className="container">
        <div className="banner">
          <div>
            <h2>¿Cuánto ahorrarías con paneles solares?</h2>
            <p>Cargá tu consumo en nuestra calculadora y obtené una estimación en un minuto.</p>
          </div>
          <a className="btn btn--claro" href={site.calculadora} target="_blank" rel="noopener" data-evento="calculadora">
            Abrir calculadora solar
          </a>
        </div>
      </div>
    </section>
  )
}

export function Preguntas({ items }) {
  const [abierta, setAbierta] = useState(0)
  return (
    <section id="preguntas" className="seccion seccion--alt">
      <div className="container container--angosto">
        <h2>Preguntas frecuentes</h2>
        {items.map((q, i) => (
          <div key={q.p} className={`faq ${abierta === i ? 'faq--abierta' : ''}`}>
            <button className="faq__p" aria-expanded={abierta === i} onClick={() => setAbierta(abierta === i ? -1 : i)}>
              {q.p}
              <span aria-hidden="true">{abierta === i ? '−' : '+'}</span>
            </button>
            <p className="faq__r" hidden={abierta !== i}>{q.r}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Contacto() {
  const [form, setForm] = useState({ nombre: '', localidad: '', consumo: '' })
  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  // El formulario no usa servidor: arma un mensaje y abre WhatsApp
  const enviar = (e) => {
    e.preventDefault()
    const msg = `Hola Ecoenergy! Soy ${form.nombre} de ${form.localidad}.` +
      (form.consumo ? ` Mi factura de luz es de aprox. $${form.consumo} por mes.` : '') +
      ' Quiero pedir un presupuesto.'
    registrar('formulario', { localidad: form.localidad })
    window.open(waLink(msg), '_blank')
  }

  return (
    <section id="contacto" className="seccion">
      <div className="container contacto">
        <div>
          <h2 id="titulo-contacto">Pedí tu presupuesto sin cargo</h2>
          <p>Completá tus datos y te respondemos por WhatsApp.</p>
          <ul className="datos">
            <li>💬 <a href={waLink()} target="_blank" rel="noreferrer" data-ubicacion="contacto">WhatsApp {site.telefono}</a></li>
            <li>📞 <a href={`tel:+54${site.whatsapp.slice(2)}`}>Llamar al {site.telefono}</a></li>
            <li>📷 <a href={`https://www.instagram.com/${site.instagram}/`} target="_blank" rel="noreferrer">@{site.instagram}</a></li>
            <li>📍 {site.zona}</li>
          </ul>
        </div>
        <form className="form" onSubmit={enviar}>
          <label>
            Nombre
            <input name="nombre" value={form.nombre} onChange={cambiar} required />
          </label>
          <label>
            Localidad
            <input name="localidad" value={form.localidad} onChange={cambiar} required />
          </label>
          <label>
            Factura de luz mensual (opcional)
            <input name="consumo" type="number" min="0" value={form.consumo} onChange={cambiar} placeholder="Ej: 80000" />
          </label>
          <button className="btn" type="submit">Enviar por WhatsApp</button>
        </form>
      </div>
    </section>
  )
}

export function Footer() {
  const servicios = paginas.filter((p) => p.tipo === 'servicio')
  const zonas = paginas.filter((p) => p.tipo === 'localidad')
  return (
    <footer className="footer">
      <div className="container footer__grilla">
        <div>
          <p className="footer__marca">☀ {site.nombre}</p>
          <p>{site.slogan}.</p>
          <p>{site.zona}</p>
          <p>
            <a href={waLink()} target="_blank" rel="noreferrer" data-ubicacion="footer">WhatsApp {site.telefono}</a>
            {' · '}
            <a href={`https://www.instagram.com/${site.instagram}/`} target="_blank" rel="noreferrer">@{site.instagram}</a>
          </p>
        </div>
        <nav aria-label="Servicios">
          <p className="footer__titulo">Servicios</p>
          {servicios.map((p) => <a key={p.ruta} href={enlace(p.ruta)}>{p.etiqueta}</a>)}
          <a href={site.calculadora} target="_blank" rel="noopener" data-evento="calculadora">Calculadora solar</a>
        </nav>
        <nav aria-label="Zonas">
          <p className="footer__titulo">Zonas</p>
          {zonas.map((p) => <a key={p.ruta} href={enlace(p.ruta)}>Paneles solares en {p.ciudad}</a>)}
        </nav>
      </div>
      <div className="container footer__legal">© {anio} {site.nombre} · {localidades.join(', ')} y alrededores</div>
    </footer>
  )
}

export function WhatsAppFlotante() {
  return (
    <a className="wa-flotante" href={waLink()} target="_blank" rel="noreferrer" aria-label="Escribir por WhatsApp" data-ubicacion="flotante">
      <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.4-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z" />
      </svg>
    </a>
  )
}

export function Destacados() {
  return (
    <section className="destacados" aria-label="Por qué elegir energía solar">
      <div className="container destacados__grilla">
        {destacados.map((d) => (
          <div key={d.valor} className="destacado">
            <strong>{d.valor}</strong>
            <span>{d.texto}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Paquetes() {
  return (
    <section id="sistemas" className="seccion">
      <div className="container">
        <h2>Precios de los sistemas llave en mano</h2>
        <p className="subtitulo">Instalación, capacitación y posventa incluidas. {financiacion}</p>
        <div className="grilla grilla--3">
          {kits.map((k) => (
            <article key={k.id} className={`tarjeta paquete ${k.nuevo ? 'paquete--nuevo' : ''}`}>
              <p className="paquete__potencia">Opción {k.id} · {k.potencia}{k.nuevo ? ' · Nuevo' : ''}</p>
              <h3>{k.nombre}</h3>
              <p className="paquete__precio">{usd(k.precio)} <span>en efectivo</span></p>
              <p>{k.detalle}</p>
              <ul className="paquete__incluye">
                {k.incluye.map((i) => <li key={i}>{i}</li>)}
              </ul>
              {k.upgradeLitio && <p className="paquete__extra">Upgrade a litio: +{usd(k.upgradeLitio)} (total {usd(k.precio + k.upgradeLitio)})</p>}
              <div className="paquete__cuotas" aria-label="Cuotas fijas en pesos">
                {planes.map((n) => (
                  <span key={n}><small>{n} cuotas</small>{usd(valorCuota(k, n))}</span>
                ))}
              </div>
              <a
                className="btn btn--borde btn--chico-borde"
                href={waLink(`Hola Ecoenergy! Me interesa la opción ${k.id}, ${k.nombre} (${usd(k.precio)}). ¿Me pasan más info?`)}
                target="_blank"
                rel="noreferrer"
                data-ubicacion={`paquete-${k.id}`}
              >
                Consultar por WhatsApp
              </a>
            </article>
          ))}
        </div>
        <p className="paquetes__escalable">¿Necesitás más potencia o autonomía? Todos los sistemas son escalables: se pueden sumar paneles o baterías según tu demanda.</p>
        <p className="paquetes__aviso">{avisoPrecios}</p>
      </div>
    </section>
  )
}

export function Testimonio() {
  return (
    <section id="testimonios" className="seccion seccion--alt">
      <div className="container testimonio">
        <div>
          <p className="etiqueta">Clientes reales</p>
          <h2>{site.lema}</h2>
          <p>
            Un cliente que nos conoció por redes nos contó en video cómo le fue con su sistema híbrido: 6 paneles solares con
            inversor de 6,5 kW, instalado en diciembre de 2026.
          </p>
          <p>
            Mirá más instalaciones y opiniones en{' '}
            <a href={`https://www.instagram.com/${site.instagram}/`} target="_blank" rel="noreferrer">@{site.instagram}</a>.
          </p>
        </div>
        {reelTestimonio && (
          <div className="testimonio__video">
            <iframe
              src={`https://www.instagram.com/reel/${reelTestimonio}/embed/`}
              title="Video testimonio de un cliente de Ecoenergy"
              loading="lazy"
              allowFullScreen
              scrolling="no"
            />
          </div>
        )}
      </div>
    </section>
  )
}

export function ContenidoPagina({ pagina }) {
  return (
    <>
      <section className="seccion">
        <div className="container grilla grilla--3">
          {pagina.bloques.map((b) => (
            <article key={b.titulo} className="tarjeta">
              <h2 className="tarjeta__h2">{b.titulo}</h2>
              <p>{b.texto}</p>
              {b.enlace && <a className="mas" href={enlace(b.enlace.ruta)}>{b.enlace.texto} →</a>}
            </article>
          ))}
        </div>
      </section>
      <section className="seccion seccion--alt">
        <div className="container container--angosto">
          <h2>Qué incluye</h2>
          <ul className="incluye">
            {pagina.incluye.map((i) => <li key={i}>{i}</li>)}
          </ul>
          <p className="financiacion">{financiacion}</p>
        </div>
      </section>
    </>
  )
}

export function Migas({ pagina }) {
  return (
    <nav className="migas container" aria-label="Ruta de navegación">
      <a href={enlace('/')}>Inicio</a> <span aria-hidden="true">›</span> <span>{pagina.etiqueta}</span>
    </nav>
  )
}
