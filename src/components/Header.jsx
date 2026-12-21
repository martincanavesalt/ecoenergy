import { useState } from 'react'
import { site, waLink } from '../data/site'
import logoIcono from '../assets/logo-icono.png'
import logoTexto from '../assets/logo-texto.png'
import { enlace } from '../lib/rutas'

const links = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#sistemas', label: 'Sistemas' },
  { href: '#trabajos', label: 'Trabajos' },
  { href: '#como-trabajamos', label: 'Cómo trabajamos' },
  { href: '#preguntas', label: 'Preguntas' },
  { href: '#contacto', label: 'Contacto' },
]

export default function Header() {
  const [abierto, setAbierto] = useState(false)

  return (
    <header className="header">
      <div className="container header__inner">
        <a href={enlace('/')} className="logo" aria-label={`${site.nombre} - inicio`}>
          <img src={logoIcono} alt="" className="logo__icono" width="51" height="48" />
          <img src={logoTexto} alt={`${site.nombre} - Energías Renovables`} className="logo__texto" width="112" height="34" />
        </a>

        <button
          className="menu-btn"
          aria-label="Abrir menú"
          aria-expanded={abierto}
          onClick={() => setAbierto(!abierto)}
        >
          {abierto ? '✕' : '☰'}
        </button>

        <nav className={`nav ${abierto ? 'nav--abierto' : ''}`}>
          {links.map((l) => (
            <a key={l.href} href={enlace('/') + l.href} onClick={() => setAbierto(false)}>
              {l.label}
            </a>
          ))}
          <a className="btn btn--chico" href={waLink()} target="_blank" rel="noreferrer" data-ubicacion="menu">
            Pedir presupuesto
          </a>
        </nav>
      </div>
    </header>
  )
}
