// Home homologada al estilo brutalista (ver memoria: gcl-design-direction).
import { Link } from 'react-router-dom'
import { usePageSetup } from '../lib/usePageSetup.js'
import { home } from '../data/content.js'
import { stats } from '../data/experience.js'
import { InboundFill } from '../components/inbound-treatments.jsx'

export default function Home() {
  usePageSetup('GCL Global — Growth-Driven Design & Inbound Marketing')

  return (
    <>
      {/* HERO */}
      <section className="ex-hero ex-wrap">
        <span className="ex-label ex-label--accent ex-hero__eyebrow" data-ex-reveal>
          GCL Global — Digital Studio · Orlando
        </span>
        <h1 className="ex-hero__title" data-ex-title>
          <span className="ex-hero__line">Clicks</span>
          <span className="ex-hero__line ex-hero__line--accent">into</span>
          <span className="ex-hero__line">clients.</span>
        </h1>
        <div className="ex-hero__foot">
          <p className="ex-hero__sub" data-ex-reveal>
            We turn traffic into revenue. A digital agency that designs websites which grow and market themselves.
          </p>
          <Link to="/contact-us" className="ex-btn ex-btn--primary" data-ex-reveal>Start a project</Link>
        </div>
      </section>

      {/* SERVICIOS */}
      <section className="ex-services">
        <div className="ex-wrap"><span className="ex-label" data-ex-reveal>(01) What we do</span></div>
        {home.services.map((s, i) => (
          <article className={`ex-service${s.diagram ? ' ex-service--feature' : ''}`} key={s.title}>
            <div className="ex-wrap">
              <div className="ex-service__head">
                <span className="ex-service__n">{String(i + 1).padStart(2, '0')}</span>
                <h2 className="ex-service__title" data-ex-line>{s.title}</h2>
              </div>
              <div className={`ex-service__body${s.diagram ? ' ex-service__body--wide' : ''}`}>
                <div>
                  <p className="ex-service__lead" data-ex-reveal>{s.body}</p>
                  <Link className="ex-service__link" to={s.to}>Explore {s.title} &rarr;</Link>
                </div>
                {s.diagram ? (
                  <InboundFill />
                ) : (
                  <div className="ex-service__media ex-service__media--full">
                    <img src={s.image} alt={s.title} loading="lazy" />
                  </div>
                )}
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* WHY WORK — pilares como grid brutalista */}
      <section className="ex-method ex-wrap">
        <span className="ex-label" data-ex-reveal>(02) Why work with us</span>
        <p className="ex-block__lead" data-ex-reveal style={{ marginTop: '1.5rem' }}>
          Twenty years of getting projects shipped.
        </p>
        <div className="ex-pillars">
          {home.whyWork.pillars.map((p) => (
            <div className="ex-pillar" key={p.title} data-ex-reveal>
              <span className="ex-pillar__n">{p.n} / 05</span>
              <h3 className="ex-pillar__t">{p.title}</h3>
              <p className="ex-pillar__b">{p.body}</p>
              <span className="ex-pillar__go" aria-hidden="true">&rarr;</span>
            </div>
          ))}
        </div>
      </section>

      {/* STATS */}
      <section className="ex-stats ex-wrap">
        <div className="ex-stats__grid">
          {stats.map((st) => (
            <div className="ex-stat" key={st.label}>
              <div className="ex-stat__value">
                {st.prefix && <span className="ex-suffix">{st.prefix}</span>}
                <span data-ex-count={st.value}>0</span>
                {st.suffix && <span className="ex-suffix">{st.suffix}</span>}
              </div>
              <p className="ex-stat__label">{st.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="ex-cta ex-wrap">
        <span className="ex-label ex-label--accent" data-ex-reveal>(03) Start a project</span>
        <h2 className="ex-cta__title ex-cta__title--ink-last" data-ex-title>
          <span>Let's </span><span>talk</span>
        </h2>
        <p className="ex-cta__sub" data-ex-reveal>
          Schedule a conversation with a revenue acceleration specialist.
        </p>
        <div className="ex-cta__actions" data-ex-reveal>
          <Link to="/contact-us" className="ex-btn ex-btn--primary">Contact us</Link>
          <Link to="/experience" className="ex-btn ex-btn--ghost">See the studio</Link>
        </div>
      </section>
    </>
  )
}
