import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { company } from '../data/content.js'
import { WhatsAppGlyph, PhoneGlyph, MenuGlyph, CloseGlyph, ArrowRight } from './icons.jsx'

// Menu de navegacion (sin "contact us": pasa a CTA para no duplicar intent).
const NAV = [
  { to: '/', label: 'Home', end: true },
  { to: '/growth-driven-design', label: 'Growth Driven Design' },
  { to: '/inbound-marketing', label: 'Inbound Marketing' },
]

// Header de una sola barra: transparente sobre el hero, solido (blanco) al
// hacer scroll. id="navbar" + .sticky-animate los gestiona useStickyNavbar.
export default function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  // Cerrar el panel movil al cambiar de ruta.
  useEffect(() => setOpen(false), [pathname])

  // Bloquear el scroll del fondo con el panel movil abierto.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <header className="rd-header" id="navbar">
      <div className="rd-header__bar rd-wrap rd-wrap--wide">
        <Link to="/" className="rd-logo" aria-label={`${company.name} home`}>
          <img src="/images/logo-min.png" alt={company.name} />
        </Link>

        <nav className="rd-nav" aria-label="Primary">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `rd-nav__link${isActive ? ' is-active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="rd-header__actions">
          <a className="rd-header__icon" href={company.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp">
            <WhatsAppGlyph />
          </a>
          <a className="rd-header__icon" href={company.phoneHref} aria-label={`Call ${company.phone}`}>
            <PhoneGlyph />
          </a>
          <Link to="/contact-us" className="rd-btn rd-btn--primary rd-header__cta">
            Contact us <ArrowRight />
          </Link>
          <button
            className="rd-header__burger"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <MenuGlyph />
          </button>
        </div>
      </div>

      {/* Panel movil */}
      <div className={`rd-drawer${open ? ' is-open' : ''}`} role="dialog" aria-modal="true" aria-hidden={!open}>
        <div className="rd-drawer__head rd-wrap">
          <span className="rd-logo">
            <img src="/images/logo-min.png" alt={company.name} />
          </span>
          <button className="rd-header__icon" aria-label="Close menu" onClick={() => setOpen(false)}>
            <CloseGlyph />
          </button>
        </div>
        <nav className="rd-drawer__nav rd-wrap" aria-label="Mobile">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `rd-drawer__link${isActive ? ' is-active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
          <Link to="/contact-us" className="rd-btn rd-btn--primary">
            Contact us <ArrowRight />
          </Link>
          <div className="rd-drawer__contact">
            <a href={company.whatsapp} target="_blank" rel="noreferrer"><WhatsAppGlyph /> WhatsApp</a>
            <a href={company.phoneHref}><PhoneGlyph /> {company.phone}</a>
          </div>
        </nav>
      </div>
      {open && <div className="rd-drawer__scrim" onClick={() => setOpen(false)} />}
    </header>
  )
}
