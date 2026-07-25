import { Link } from 'react-router-dom'
import { company, footer } from '../data/content.js'
import { menu } from '../data/menu.js'
import { WhatsAppGlyph, PhoneGlyph, contactIcons } from './icons.jsx'

// Pie con los widgets originales (About / Recent posts / Why choose us /
// Question) restaurados, mas la barra inferior de copyright + nav.
export default function Footer() {
  return (
    <footer className="rd-footer">
      <div className="rd-footer__widgets rd-wrap rd-wrap--wide">
        <div className="rd-fw rd-fw--about">
          <h4>About Us</h4>
          <p>{company.about}</p>
          <ul className="rd-fw__contact">
            <li>{contactIcons.pin()} <span>{company.location}</span></li>
            <li><a href={company.phoneHref}><PhoneGlyph /> <span>{company.phone}</span></a></li>
            <li><a href={`mailto:${company.email}`}>{contactIcons.mail()} <span>{company.email}</span></a></li>
          </ul>
        </div>

        <div className="rd-fw">
          <h4>Recent Posts</h4>
          <ul className="rd-fw__posts">
            {footer.recentPosts.map((p) => (
              <li key={p.slug}>
                <Link to={`/${p.slug}`}>{p.title}</Link>
                <span className="rd-fw__date">{p.date}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rd-fw">
          <h4>Why Choose Us?</h4>
          <ul className="rd-fw__list">
            {footer.whyChooseUs.map((w) => <li key={w}>{w}</li>)}
          </ul>
        </div>

        <div className="rd-fw">
          <h4>Question</h4>
          <p>Have a project in mind? Send us a note and we'll get back to you.</p>
          <a className="rd-btn rd-btn--primary rd-fw__cta" href={`mailto:${company.email}`}>Ask a question</a>
          <div className="rd-fw__social">
            <a href={company.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp"><WhatsAppGlyph /></a>
            <a href={company.phoneHref} aria-label="Call us"><PhoneGlyph /></a>
          </div>
        </div>
      </div>

      <div className="rd-footer__bar">
        <div className="rd-wrap rd-wrap--wide rd-footer__bar-inner">
          <p>© Copyright GCL GLOBAL INC 2018, All Rights Reserved</p>
          <nav className="rd-footer__nav">
            {menu.map((item) => (
              <Link key={item.id} to={item.to}>{item.label}</Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
