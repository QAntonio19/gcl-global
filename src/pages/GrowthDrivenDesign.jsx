// Growth-Driven Design homologada al estilo brutalista.
import { Link } from 'react-router-dom'
import { usePageSetup } from '../lib/usePageSetup.js'
import { gdd } from '../data/content.js'
import RoiChart from '../components/RoiChart.jsx'

export default function GrowthDrivenDesign() {
  usePageSetup('Growth-Driven Design — GCL Global')

  return (
    <>
      <section className="ex-phero ex-wrap">
        <span className="ex-phero__index" data-ex-reveal>Service 01 — Growth-Driven Design</span>
        <h1 className="ex-phero__title" data-ex-title>Smart &amp; spontaneous web design</h1>
        <p className="ex-phero__sub" data-ex-reveal>{gdd.hero.text}</p>
      </section>

      {/* Intro */}
      <section className="ex-block ex-wrap">
        <span className="ex-block__label" data-ex-reveal>Welcome to</span>
        <div className="ex-block__split">
          <p className="ex-block__lead" data-ex-line>{gdd.intro.title}</p>
          <div className="ex-block__body" data-ex-reveal><p>{gdd.intro.body}</p></div>
        </div>
      </section>

      {/* Etapas */}
      <section className="ex-method ex-wrap">
        <span className="ex-label" data-ex-reveal>(01) How it works</span>
        <p className="ex-block__lead" data-ex-reveal style={{ marginTop: '1.5rem' }}>Three stages, one continuous loop.</p>
        <div className="ex-pillars">
          {gdd.stages.map((s) => (
            <div className="ex-pillar" key={s.title} data-ex-reveal>
              <span className="ex-pillar__n">{s.n} / {String(gdd.stages.length).padStart(2, '0')}</span>
              <h3 className="ex-pillar__t">{s.title}</h3>
              <p className="ex-pillar__b">{s.body}</p>
              <span className="ex-pillar__go" aria-hidden="true">&rarr;</span>
            </div>
          ))}
        </div>
      </section>

      {/* ROI */}
      <section className="ex-block ex-wrap">
        <span className="ex-block__label" data-ex-reveal>{gdd.roi.eyebrow}</span>
        <div className="ex-roi">
          <div className="ex-roi__media ex-roi__media--chart">
            <RoiChart />
          </div>
          <div>
            <h2 className="ex-block__lead" data-ex-line>{gdd.roi.title}</h2>
            <div className="ex-block__body" data-ex-reveal><p>{gdd.roi.body}</p></div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="ex-cta ex-wrap">
        <span className="ex-label ex-label--accent" data-ex-reveal>Start a project</span>
        <h2 className="ex-cta__title" data-ex-title><span>Plan your </span><span>growth</span></h2>
        <p className="ex-cta__sub" data-ex-reveal>{gdd.cta.button}.</p>
        <div className="ex-cta__actions" data-ex-reveal>
          <Link to="/contact-us" className="ex-btn ex-btn--primary">Contact us</Link>
          <Link to="/inbound-marketing" className="ex-btn ex-btn--ghost">Inbound Marketing</Link>
        </div>
      </section>
    </>
  )
}
