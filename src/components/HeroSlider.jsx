import { useState, useEffect, useCallback, useRef } from 'react'
import { Link } from 'react-router-dom'

// React port of the custom hero slider that the original site injected into
// #rev_slider_1_1_wrapper. Markup and class names are identical so
// css/custom-slider.css styles it exactly as before.
const SLIDES = [
  { t: 'Promote a Team', s: 'With Expert Web Developers', bg: '/images/slider-01-min.jpg' },
  { t: 'Test-Learn-Adopt', s: 'A Website to Engage Every Visitor!', bg: '/images/slider-01-min.jpg' },
  { t: 'Marketing Is Not Just Links', s: 'But Builds Valuable Relationships', bg: '/images/slider-01-min.jpg' },
]

const INTERVAL = 9000

export default function HeroSlider() {
  const [current, setCurrent] = useState(0)
  const timer = useRef(null)

  const goto = useCallback((i) => {
    setCurrent(((i % SLIDES.length) + SLIDES.length) % SLIDES.length)
  }, [])

  const next = useCallback(() => goto(current + 1), [current, goto])
  const prev = useCallback(() => goto(current - 1), [current, goto])

  useEffect(() => {
    timer.current = setInterval(() => setCurrent((c) => (c + 1) % SLIDES.length), INTERVAL)
    return () => clearInterval(timer.current)
  }, [])

  return (
    <div id="rev_slider_1_1_wrapper" className="rev_slider_wrapper fullwidthbanner-container" style={{ height: '742px' }}>
      <div className="gcl-custom-slider-container">
        <div className="gcl-custom-slider">
          {SLIDES.map((slide, i) => (
            <div key={i} className={`gcl-slide${i === current ? ' active' : ''}`}>
              <div className="gcl-slide-bg" style={{ backgroundImage: `url(${slide.bg})` }} />
              <div className="gcl-slide-content">
                <h2 className="gcl-slide-title">{slide.t}</h2>
                <h3 className="gcl-slide-subtitle">{slide.s}</h3>
                <Link to="/contact-us" className="gcl-slide-btn">
                  GET IN TOUCH <i className="fa fa-minus" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="gcl-slider-arrows">
          <div className="gcl-slider-arrow gcl-arrow-up" onClick={prev} role="button" aria-label="Previous slide">
            <i className="fa fa-angle-up" />
          </div>
          <div className="gcl-slider-arrow gcl-arrow-down" onClick={next} role="button" aria-label="Next slide">
            <i className="fa fa-angle-down" />
          </div>
        </div>

        <div className="gcl-slider-bullets">
          {SLIDES.map((_, i) => (
            <div
              key={i}
              className={`gcl-slider-bullet${i === current ? ' active' : ''}`}
              onClick={() => goto(i)}
              role="button"
              aria-label={`Go to slide ${i + 1}`}
            >
              <span>0{i + 1}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
