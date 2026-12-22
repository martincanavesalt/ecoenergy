import { useState } from 'react'
import { kits, panelExtra, solar, waLink } from '../data/site'
import { planes, usd, pesos, fmt, kwp, kwhPorKwpBimestre, precioEfectivo, valorCuota, sugerirKit, cobertura, extraSinPrecio } from '../lib/precios'

const soloDigitos = (v) => v.replace(/\D/g, '').slice(0, 9)

// Calculadora del hero: con la factura y el consumo bimestral sugiere un sistema,
// deja elegir paneles y forma de pago, y muestra el precio al instante.
export default function CalculadoraHero() {
  const [factura, setFactura] = useState('')
  const [kwh, setKwh] = useState('')
  const [trifasico, setTrifasico] = useState(false)
  const [kitId, setKitId] = useState(2)
  const [extra, setExtra] = useState(0)
  const [litio, setLitio] = useState(false)
  const [plan, setPlan] = useState('efectivo')

  const consumo = Number(kwh) || 0
  const monto = Number(factura) || 0
  const sugerido = sugerirKit(consumo, trifasico)
  const kit = kits.find((k) => k.id === kitId)
  const paneles = kit.paneles ? kit.paneles + extra : null
  const opciones = { extra, litio }
  const efectivo = precioEfectivo(kit, opciones)
  const cuota = plan === 'efectivo' ? null : valorCuota(kit, plan, opciones)
  const cubre = cobertura(kit, paneles, consumo)
  const generacion = paneles ? kwp(kit, paneles) * kwhPorKwpBimestre : 0
  // Ahorro mostrado con tope en solar.ahorroMaximo (50%): lo que promete la web, "hasta 50% menos en tu factura"
  const ahorro = monto && cubre ? monto * Math.min(cubre / 100, solar.ahorroMaximo) : 0
  const sinPrecio = extraSinPrecio(extra)

  const elegirKit = (id) => {
    setKitId(id)
    setExtra(0)
    setLitio(false)
  }

  const actualizarConsumo = (valor) => {
    setKwh(valor)
    const s = sugerirKit(Number(valor) || 0, trifasico)
    if (s) elegirKit(s.id)
  }

  const actualizarFase = (tri) => {
    setTrifasico(tri)
    const s = sugerirKit(consumo, tri)
    if (s) elegirKit(s.id)
  }

  const formaPago = plan === 'efectivo' ? `en efectivo (${usd(efectivo)})` : `en ${plan} cuotas de ${usd(cuota)}`
  const mensaje =
    'Hola Ecoenergy! Usé la calculadora de la web.' +
    (monto ? ` Mi última factura fue de ${pesos(monto)}` : '') +
    (consumo ? `${monto ? ' y' : ' Mi'} consumo es de ${fmt(consumo)} kWh por bimestre.` : monto ? '.' : '') +
    ` Me interesa la opción ${kit.id}, ${kit.nombre}` +
    (paneles ? ` con ${paneles} paneles` : '') +
    (litio ? ' y batería de litio' : '') +
    `, ${formaPago}${sinPrecio ? ` más ${extra} panel${extra > 1 ? 'es' : ''} adicional${extra > 1 ? 'es' : ''}` : ''}. ¿Me pasan más info?`

  return (
    <div className="calc" id="cuanto-sale">
      <p className="calc__titulo">¿Cuánto te sale? Calculalo acá</p>

      <div className="calc__preguntas">
        <label>
          ¿Cuánto pagaste en tu última factura de luz?
          <span className="calc__campo">
            <span aria-hidden="true">$</span>
            <input inputMode="numeric" autoComplete="off" placeholder="Ej: 85.000" value={factura ? fmt(factura) : ''}
              onChange={(e) => setFactura(soloDigitos(e.target.value))} />
          </span>
        </label>
        <label>
          ¿Cuántos kWh consumiste en el bimestre?
          <span className="calc__campo">
            <input inputMode="numeric" autoComplete="off" placeholder="Ej: 900" value={kwh ? fmt(kwh) : ''}
              onChange={(e) => actualizarConsumo(soloDigitos(e.target.value))} />
            <span aria-hidden="true">kWh</span>
          </span>
        </label>
      </div>
      <label className="calc__check">
        <input type="checkbox" checked={trifasico} onChange={(e) => actualizarFase(e.target.checked)} />
        Tengo conexión trifásica
      </label>

      {sugerido && (
        <p className="calc__sugerencia">
          Te sugerimos la <strong>opción {sugerido.id}: {sugerido.nombre}</strong>
          {sugerido.id !== kit.id && (
            <button type="button" className="calc__link" onClick={() => elegirKit(sugerido.id)}>volver a la sugerida</button>
          )}
        </p>
      )}

      <div className="calc__kits" role="radiogroup" aria-label="Sistema">
        {kits.map((k) => (
          <button key={k.id} type="button" role="radio" aria-checked={k.id === kit.id}
            className={`calc__kit ${k.id === kit.id ? 'activo' : ''}`} onClick={() => elegirKit(k.id)}>
            <span>Opción {k.id}</span>
            <small>{k.potencia}</small>
            {sugerido?.id === k.id && <em>Sugerido</em>}
          </button>
        ))}
      </div>

      <div className="calc__armado">
        <p className="calc__kit-nombre">{kit.nombre}</p>
        <p className="calc__kit-detalle">{kit.incluye.join(' · ')}</p>

        {kit.paneles && (
          <div className="calc__fila">
            <span>Paneles de {kit.panelW} W</span>
            <span className="calc__stepper">
              <button type="button" onClick={() => setExtra(Math.max(0, extra - 1))} disabled={extra === 0} aria-label="Sacar un panel">−</button>
              <strong>{paneles}</strong>
              <button type="button" onClick={() => setExtra(Math.min(panelExtra.maximo, extra + 1))} disabled={extra >= panelExtra.maximo}
                aria-label="Sumar un panel">+</button>
            </span>
          </div>
        )}
        {sinPrecio && <p className="calc__nota">Los paneles adicionales te los cotizamos por WhatsApp.</p>}

        {kit.upgradeLitio && (
          <div className="calc__fila">
            <span>Baterías</span>
            <span className="calc__segmento">
              <button type="button" className={!litio ? 'activo' : ''} onClick={() => setLitio(false)}>Gel</button>
              <button type="button" className={litio ? 'activo' : ''} onClick={() => setLitio(true)}>Litio +{usd(kit.upgradeLitio)}</button>
            </span>
          </div>
        )}

        {cubre !== null && (
          <p className="calc__cobertura">
            Genera unos <strong>{fmt(generacion)} kWh por bimestre</strong>
            {ahorro > 0 && <> · ahorro estimado de hasta <strong>{pesos(ahorro)}</strong> por bimestre</>}.
          </p>
        )}
      </div>

      <div className="calc__pago" role="radiogroup" aria-label="Forma de pago">
        {['efectivo', ...planes].map((p) => (
          <button key={p} type="button" role="radio" aria-checked={plan === p} className={plan === p ? 'activo' : ''} onClick={() => setPlan(p)}>
            {p === 'efectivo' ? 'Efectivo' : `${p} cuotas`}
          </button>
        ))}
      </div>

      <div className="calc__precio" aria-live="polite">
        {plan === 'efectivo' ? (
          <>
            <span>{sinPrecio ? 'Desde' : 'Precio en efectivo'}</span>
            <strong>{usd(efectivo)}</strong>
          </>
        ) : (
          <>
            <span>{plan} cuotas fijas en pesos de</span>
            <strong>{usd(cuota)}</strong>
            <small>Total financiado {usd(cuota * plan)} · efectivo {usd(efectivo)}</small>
          </>
        )}
      </div>

      <a className="btn calc__cta" href={waLink(mensaje)} target="_blank" rel="noreferrer" data-ubicacion="calculadora-hero"
        data-evento="quiero-equipo" data-kit={kit.id} data-pago={plan === 'efectivo' ? 'efectivo' : `${plan} cuotas`}>
        Quiero este equipo
      </a>
      <p className="calc__aviso">
        Llave en mano: equipos, materiales, instalación, capacitación y posventa. Cuotas con tarjeta de crédito vía Getnet, el monto en USD es
        de referencia y la cuota en pesos se fija con el tipo de cambio del día. <strong>Los precios pueden variar sin previo aviso.</strong>
      </p>
    </div>
  )
}
