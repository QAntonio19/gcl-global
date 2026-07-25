// Inbound Marketing homologada al estilo brutalista.
import { Link } from 'react-router-dom'
import { usePageSetup } from '../lib/usePageSetup.js'
import { inbound } from '../data/content.js'
import { InboundStack } from '../components/inbound-treatments.jsx'

export default function InboundMarketing() {
  usePageSetup('Inbound Marketing — GCL Global')

  return (
    <>
      <section className="ex-phero ex-wrap">
        <span className="ex-phero__index" data-ex-reveal>Service 02 — Inbound Marketing</span>
        <h1 className="ex-phero__title" data-ex-title>Marketing that customers love</h1>
        <p className="ex-phero__sub" data-ex-reveal>{inbound.hero.text}</p>
      </section>

      {/* Intro */}
      <section className="ex-block ex-wrap">
        <span className="ex-block__label" data-ex-reveal>The idea</span>
        <div className="ex-block__split">
          <p className="ex-block__lead" data-ex-line>{inbound.intro.title}</p>
          <div className="ex-block__body" data-ex-reveal><p>{inbound.intro.body}</p></div>
        </div>
      </section>

      {/* Comparativa */}
      <section className="ex-block ex-wrap">
        <span className="ex-label" data-ex-reveal>(01) The difference</span>
        <div className="ex-compare2">
          <div className="ex-compare2__col ex-compare2__col--old" data-ex-reveal>
            <span className="ex-compare2__h">{inbound.compare.old.label}</span>
            <ul>{inbound.compare.old.items.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
          <div className="ex-compare2__col ex-compare2__col--new" data-ex-reveal>
            <span className="ex-compare2__h">{inbound.compare.neu.label}</span>
            <ul>{inbound.compare.neu.items.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        </div>
      </section>

      {/* Metodologia — diagrama recreado en codigo */}
      <section className="ex-method ex-wrap">
        <span className="ex-label" data-ex-reveal>(02) The methodology</span>
        <p className="ex-block__lead" data-ex-reveal style={{ marginTop: '1.5rem' }}>
          Four actions that move strangers to promoters.
        </p>
        <InboundStack />
      </section>

      {/* Servicios — lista indice grande */}
      <section className="ex-block ex-wrap">
        <span className="ex-label" data-ex-reveal>(03) What we cover</span>
        <ul className="ex-index">
          {inbound.services.map((s, i) => (
            <li key={s} data-ex-reveal>
              <span className="ex-index__n">{String(i + 1).padStart(2, '0')}</span>
              <span className="ex-index__t">{s}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* CTA */}
      <section className="ex-cta ex-wrap">
        <span className="ex-label ex-label--accent" data-ex-reveal>Start a project</span>
        <h2 className="ex-cta__title" data-ex-title><span>Get more </span><span>clients</span></h2>
        <p className="ex-cta__sub" data-ex-reveal>{inbound.cta.button}.</p>
        <div className="ex-cta__actions" data-ex-reveal>
          <Link to="/contact-us" className="ex-btn ex-btn--primary">Contact us</Link>
          <Link to="/growth-driven-design" className="ex-btn ex-btn--ghost">Growth-Driven Design</Link>
        </div>
      </section>
    </>
  )
}
