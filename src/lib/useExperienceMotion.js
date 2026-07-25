import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(ScrollTrigger, SplitText)

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const EASE = 'power4.out'

// Todo el motion de la landing brutalista, centralizado y con limpieza via
// gsap.context(). Selecciona por data-attributes puestos en Experience.jsx.
export function useExperienceMotion(rootRef) {
  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    // Movimiento reducido: nada de animacion, pero los contadores deben mostrar
    // su valor final (si no, se quedarian en 0).
    if (reduced()) {
      root.querySelectorAll('[data-ex-count]').forEach((el) => {
        el.textContent = el.getAttribute('data-ex-count')
      })
      return
    }

    // --- Smooth scroll (Lenis) sobre el ticker de GSAP ---
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
      wheelMultiplier: 0.95,
    })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    const splits = []
    let ctx

    // Esperar a las fuentes: SplitText mide mal si parte antes de cargarlas.
    const start = () => {
      ctx = gsap.context(() => {
        // 1) TITULARES KINETIC (hero + CTA): reveal char por char con mask.
        root.querySelectorAll('[data-ex-title]').forEach((title) => {
          const split = new SplitText(title, { type: 'chars', charsClass: 'ex-char', mask: 'chars', smartWrap: true })
          splits.push(split)
          gsap.from(split.chars, {
            yPercent: 115,
            duration: 1,
            ease: EASE,
            stagger: 0.035,
            scrollTrigger: { trigger: title, start: 'top 85%' },
          })
        })

        // 2) LINEAS grandes de servicio: char reveal al entrar.
        root.querySelectorAll('[data-ex-line]').forEach((el) => {
          const split = new SplitText(el, { type: 'chars', charsClass: 'ex-char', mask: 'chars', smartWrap: true })
          splits.push(split)
          gsap.from(split.chars, {
            yPercent: 115,
            duration: 0.8,
            ease: EASE,
            stagger: 0.02,
            scrollTrigger: { trigger: el, start: 'top 88%' },
          })
        })

        // 3) REVEALS simples (subtitulos, listas, pasos, botones).
        root.querySelectorAll('[data-ex-reveal]').forEach((el) => {
          gsap.from(el, {
            y: 40,
            opacity: 0,
            duration: 0.9,
            ease: EASE,
            scrollTrigger: { trigger: el, start: 'top 90%' },
          })
        })

        // 4) MANIFIESTO: las palabras se "encienden" con el scroll (scrub).
        const words = root.querySelectorAll('[data-ex-manifesto] .ex-word')
        if (words.length) {
          gsap.set(words, { color: 'rgba(243,240,233,0.20)' })
          gsap.to(words, {
            color: (i, el) => (el.classList.contains('ex-word--key') ? '#f7931e' : '#f3f0e9'),
            ease: 'none',
            stagger: 0.5,
            scrollTrigger: {
              trigger: root.querySelector('[data-ex-manifesto]'),
              start: 'top 75%',
              end: 'bottom 60%',
              scrub: true,
            },
          })
        }

        // 5) PARALLAX de las imagenes de servicio.
        root.querySelectorAll('[data-ex-parallax] img').forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -12 },
            {
              yPercent: 12,
              ease: 'none',
              scrollTrigger: { trigger: img.closest('[data-ex-parallax]'), start: 'top bottom', end: 'bottom top', scrub: true },
            },
          )
        })

        // 6) CONTADORES gigantes: 0 -> valor al entrar.
        root.querySelectorAll('[data-ex-count]').forEach((el) => {
          const end = parseFloat(el.getAttribute('data-ex-count'))
          const obj = { v: 0 }
          gsap.to(obj, {
            v: end,
            duration: 1.6,
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 85%' },
            onUpdate: () => { el.textContent = Math.round(obj.v) },
          })
        })

        // 7) MARQUEE infinito, con deriva segun la velocidad de scroll.
        const track = root.querySelector('[data-ex-marquee]')
        if (track) {
          const loop = gsap.to(track, { xPercent: -50, duration: 22, ease: 'none', repeat: -1 })
          ScrollTrigger.create({
            trigger: track,
            start: 'top bottom',
            end: 'bottom top',
            onUpdate: (self) => {
              const v = 1 + Math.min(Math.abs(self.getVelocity()) / 1200, 4)
              gsap.to(loop, { timeScale: v, duration: 0.3, overwrite: true })
            },
          })
        }

        ScrollTrigger.refresh()
      }, root)
    }

    let started = false
    const run = () => { if (!started) { started = true; start() } }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(run)
      // salvaguarda por si las fuentes tardan/fallan
      setTimeout(run, 1200)
    } else {
      run()
    }

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      splits.forEach((s) => s.revert())
      if (ctx) ctx.revert()
    }
  }, [rootRef])
}
