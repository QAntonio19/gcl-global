import { Link } from 'react-router-dom'
import { usePageSetup } from '../lib/usePageSetup.js'
import { company } from '../data/content.js'
import { hero, manifesto, services, method, stats, marquee, cta } from '../data/experience.js'
import { InboundRail } from '../components/inbound-treatments.jsx'

// Landing "Studio". El chrome (header/footer/grid) y el motion los aporta
// ExpLayout; aqui solo van las secciones.
function tokenize(text) {
  return text.split(/(\*[^*]+\*)/).filter(Boolean).flatMap((chunk) => {
    const key = chunk.startsWith('*') && chunk.endsWith('*')
    const clean = key ? chunk.slice(1, -1) : chunk
    return clean.split(/(\s+)/).filter((w) => w.length).map((w) => ({ text: w, key: key && w.trim().length > 0 }))
  })
}

export default function Experience() {
  usePageSetup('Studio — GCL Global')
  const words = tokenize(manifesto.text)

  return (
    <>
      <section className="ex-hero ex-wrap">
        <span className="ex-label ex-label--accent ex-hero__eyebrow" data-ex-reveal>{hero.eyebrow}</span>
        <h1 className="ex-hero__title" data-ex-title>
          {hero.lines.map((line, i) => (
            <span key={i} className={`ex-hero__line${i === hero.accentLine ? ' ex-hero__line--accent' : ''}`}>{line}</span>
          ))}
        </h1>
        <div className="ex-hero__foot">
          <p className="ex-hero__sub" data-ex-reveal>{hero.sub}</p>
          <span className="ex-hero__scroll" data-ex-reveal>{hero.scroll}</span>
        </div>
      </section>

      <section className="ex-manifesto ex-wrap">
        <span className="ex-label">(01) Who we are</span>
        <p className="ex-manifesto__text" data-ex-manifesto>
          {words.map((w, i) => <span key={i} className={`ex-word${w.key ? ' ex-word--key' : ''}`}>{w.text}</span>)}
        </p>
      </section>

      <section className="ex-services">
        <div className="ex-wrap"><span className="ex-label">(02) What we do</span></div>
        {services.map((s) => (
          <article className="ex-service" key={s.n}>
            <div className="ex-wrap">
              <div className="ex-service__head">
                <span className="ex-service__n">{s.n}</span>
                <h2 className="ex-service__title" data-ex-line>{s.title}</h2>
              </div>
              <div className={`ex-service__body${s.diagram ? ' ex-service__body--wide' : ''}`}>
                <div>
                  <p className="ex-service__lead" data-ex-reveal>{s.lead}</p>
                  <ul className="ex-service__points">{s.points.map((p) => <li key={p} data-ex-reveal>{p}</li>)}</ul>
                  <Link className="ex-service__link" to={s.to}>Explore {s.title} &rarr;</Link>
                </div>
                {s.diagram ? (
                  <InboundRail />
                ) : (
                  <div className="ex-service__media" data-ex-parallax><img src={s.image} alt={s.title} loading="lazy" /></div>
                )}
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="ex-method ex-wrap">
        <span className="ex-label">(03) The method</span>
        <div className="ex-method__grid">
          {method.map((m) => (
            <div className="ex-step" key={m.n} data-ex-reveal>
              <span className="ex-step__n">{m.n}</span>
              <h3 className="ex-step__title">{m.title}</h3>
              <p className="ex-step__body">{m.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="ex-stats ex-wrap">
        <div className="ex-stats__grid">
          {stats.map((st) => (
            <div className="ex-stat" key={st.label}>
              <div className="ex-stat__value"><span data-ex-count={st.value}>0</span>{st.suffix && <span className="ex-suffix">{st.suffix}</span>}</div>
              <p className="ex-stat__label">{st.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="ex-marquee" aria-hidden="true">
        <div className="ex-marquee__track" data-ex-marquee>
          {[...marquee, ...marquee].map((m, i) => (
            <span key={i} className={`ex-marquee__item${i % 2 ? ' ex-marquee__item--ghost' : ''}`}>{m}</span>
          ))}
        </div>
      </section>

      <section className="ex-cta ex-wrap">
        <span className="ex-label ex-label--accent">(04) Start a project</span>
        <h2 className="ex-cta__title" data-ex-title>{cta.lines.map((l, i) => <span key={i}>{l}{i < cta.lines.length - 1 ? ' ' : ''}</span>)}</h2>
        <p className="ex-cta__sub" data-ex-reveal>{cta.sub}</p>
        <div className="ex-cta__actions" data-ex-reveal>
          <Link to="/contact-us" className="ex-btn ex-btn--primary">Contact us</Link>
          <a href={company.whatsapp} target="_blank" rel="noreferrer" className="ex-btn ex-btn--ghost">WhatsApp</a>
        </div>
      </section>
    </>
  )
}
