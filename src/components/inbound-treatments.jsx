// Tres tratamientos DISTINTOS de la metodologia inbound, cada uno con su
// propia mecanica de motion (ver useSiteMotion). Mismo dato, distinto gesto.
import { inboundMethod as M } from '../data/experience.js'

// Foto que rellena cada palabra (recorte tipografico, tintada en naranja).
const FILL = {
  Attract: '/images/slider-01-min.jpg',
  Convert: '/images/abt_01-min.jpg',
  Close: '/images/anlis-bg-min.jpg',
  Delight: '/images/abt_02-min.jpg',
}

// 1) HOME — cine a pantalla: la escena se fija y cada fase entra en grande al
// scrollear (arriba/abajo), con la palabra rellena de imagen.
export function InboundFill() {
  return (
    <div className="ex-cin" data-ex-cin>
      <div className="ex-cin__stage">
        {M.phases.map((p) => (
          <article className="ex-cin__slide" key={p.n}>
            <span className="ex-cin__idx">{p.n}<b> / {String(M.phases.length).padStart(2, '0')}</b></span>
            <h3 className="ex-cin__word" style={{ '--img': `url(${FILL[p.title]})` }}>{p.title}</h3>
            <div className="ex-cin__meta">
              <span className="ex-cin__state">{p.from} &rarr; {p.to}</span>
              <span className="ex-cin__tools">{p.tools.join(' · ')}</span>
            </div>
          </article>
        ))}
        <div className="ex-cin__rail" aria-hidden="true">
          {M.phases.map((p) => <span className="ex-cin__tick" key={p.n} />)}
        </div>
      </div>
    </div>
  )
}

// 2) STUDIO — riel horizontal: los estados se encienden en cascada (scrub).
export function InboundRail() {
  return (
    <div className="ex-rail" data-ex-rail>
      <div className="ex-rail__line"><span className="ex-rail__fill" /></div>
      <ol className="ex-rail__states">
        {M.chain.map((s, i) => (
          <li className="ex-rail__node" key={s} style={{ '--i': i }}>
            <span className="ex-rail__dot" />
            <span className="ex-rail__label">{s}</span>
            {M.phases[i] && <span className="ex-rail__phase">{M.phases[i].n} {M.phases[i].title}</span>}
          </li>
        ))}
      </ol>
    </div>
  )
}

// 3) INBOUND — acordeon: cada fila se expande con hover / al centrarse en scroll.
export function InboundStack() {
  return (
    <div className="ex-stack" data-ex-stack>
      {M.phases.map((p) => (
        <div className="ex-stack__row" key={p.n} data-ex-reveal>
          <div className="ex-stack__head">
            <span className="ex-stack__num">{p.n}</span>
            <h3 className="ex-stack__title">{p.title}</h3>
            <span className="ex-stack__jump">{p.from} &rarr; {p.to}</span>
          </div>
          <div className="ex-stack__detail">
            <div className="ex-stack__detail-in">
              <ul>{p.tools.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
