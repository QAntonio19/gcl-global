import { useState, useEffect } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { company } from '../../data/content.js'
import { MenuGlyph, CloseGlyph } from '../icons.jsx'

// Los mismos 4 items del sitio original (nombres completos, sin "Studio").
const NAV = [
  { to: '/', label: 'Home', end: true },
  { to: '/growth-driven-design', label: 'Growth Driven Design' },
  { to: '/inbound-marketing', label: 'Inbound Marketing' },
  { to: '/contact-us', label: 'Contact Us' },
]

// Header brutalista compartido por todo el sitio homologado.
export default function ExpHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <header className={`ex-nav${scrolled ? ' is-scrolled' : ''}`}>
        <div className="ex-nav__inner">
          <Link to="/" className="ex-nav__brand" aria-label="GCL Global — home">
            <img className="ex-nav__logo" src="/images/logo-ink-min.png" alt="GCL Global" width="202" height="54" />
          </Link>
          <nav className="ex-nav__menu">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.end}
                className={({ isActive }) => `ex-nav__link${isActive ? ' is-active' : ''}`}>
                {n.label}
              </NavLink>
            ))}
          </nav>
          <button className="ex-nav__burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(true)}>
            <MenuGlyph />
          </button>
        </div>
      </header>

      <div className={`ex-drawer${open ? ' is-open' : ''}`} role="dialog" aria-modal="true" aria-hidden={!open}>
        <div className="ex-drawer__top">
          <span className="ex-nav__brand"><img className="ex-nav__logo" src="/images/logo-ink-min.png" alt="GCL Global" width="202" height="54" /></span>
          <button className="ex-nav__burger" aria-label="Close" onClick={() => setOpen(false)}><CloseGlyph /></button>
        </div>
        <nav className="ex-drawer__menu">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.end}
              className={({ isActive }) => `ex-drawer__link${isActive ? ' is-active' : ''}`}>
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="ex-drawer__foot">
          <a href={`mailto:${company.email}`}>{company.email}</a> · {company.phone}
        </div>
      </div>
    </>
  )
}
