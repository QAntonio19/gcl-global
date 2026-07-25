import { Link } from 'react-router-dom'
import { company, footer } from '../../data/content.js'

// Footer brutalista compartido. Reutiliza .ex-footer + widgets propios.
export default function ExpFooter() {
  return (
    <footer className="ex-sfooter">
      <div className="ex-wrap ex-sfooter__grid">
        <div className="ex-sfooter__brand">
          <span className="ex-sfooter__logo"><img src="/images/logo-ink-min.png" alt="GCL Global" width="202" height="54" /></span>
          <p>{company.about}</p>
        </div>
        <div className="ex-sfooter__col">
          <span className="ex-sfooter__h">Site</span>
          <Link to="/">Home</Link>
          <Link to="/growth-driven-design">Growth-Driven Design</Link>
          <Link to="/inbound-marketing">Inbound Marketing</Link>
          <Link to="/experience">Studio</Link>
          <Link to="/contact-us">Contact</Link>
        </div>
        <div className="ex-sfooter__col">
          <span className="ex-sfooter__h">Contact</span>
          <a href={`mailto:${company.email}`}>{company.email}</a>
          <a href={company.phoneHref}>{company.phone}</a>
          <a href={company.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
          <span>{company.location}</span>
        </div>
      </div>
      <div className="ex-wrap ex-sfooter__bar">
        <span>© GCL Global INC 2018</span>
        <span>Growth-Driven Design · Inbound Marketing</span>
      </div>
    </footer>
  )
}
