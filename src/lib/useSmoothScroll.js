import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import Snap from 'lenis/snap'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const easeExpo = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t))

// Experiencia de scroll completa:
//   1. Inercia con Lenis, conducida por el ticker de GSAP (una sola fuente de
//      tiempo, sin dos rAF compitiendo).
//   2. Snap por secciones via lenis/snap (proximity) — NO scroll-snap de CSS,
//      que peleaba con la inercia.
//   3. Motion ligado al scroll (scrub): por cada seccion, sus componentes
//      entran escalonados conforme la seccion sube, se mantienen mientras esta
//      centrada y salen conforme se va. La siguiente entra, y asi.
export function useSmoothScroll() {
  const { pathname } = useLocation()
  const lenisRef = useRef(null)

  // Lenis + ticker de GSAP (persistente entre rutas).
  useEffect(() => {
    if (reduced()) return

    const lenis = new Lenis({
      duration: 1.05,
      easing: easeExpo,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      syncTouch: false,
    })
    lenisRef.current = lenis

    // ScrollTrigger se entera de cada scroll de Lenis, y Lenis avanza en el
    // ticker de GSAP: ambos leen el mismo reloj, sin desincronizarse.
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // Snap + motion scrub: se rehacen en cada ruta, cuando el DOM nuevo montó.
  useEffect(() => {
    if (reduced()) return
    const lenis = lenisRef.current
    if (!lenis) return

    let snap
    let ctx
    // dos rAF: deja que el layout de la ruta se asiente antes de medir posiciones.
    const raf = requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        ctx = gsap.context(() => {
          gsap.utils.toArray('.rd-section').forEach((section) => {
            const items = section.querySelectorAll('.rd-reveal')
            if (!items.length) return

            gsap
              .timeline({
                scrollTrigger: {
                  trigger: section,
                  start: 'top bottom', // la seccion empieza a entrar por abajo
                  end: 'bottom top', // termina de salir por arriba
                  scrub: 0.6, // ligado al scroll, con leve inercia de "catch-up"
                },
              })
              // entrada escalonada
              .fromTo(
                items,
                { opacity: 0, y: 60 },
                { opacity: 1, y: 0, ease: 'power2.out', stagger: 0.08, duration: 1 },
              )
              // hold: plena mientras la seccion esta centrada
              .to(items, { opacity: 1, y: 0, duration: 1 })
              // salida escalonada
              .to(items, { opacity: 0, y: -60, ease: 'power2.in', stagger: 0.06, duration: 1 })
          })
        })

        snap = new Snap(lenis, {
          type: 'proximity',
          duration: 0.9,
          easing: easeExpo,
          distanceThreshold: '22%',
          debounce: 300,
        })
        const sections = document.querySelectorAll('.hero-slider, .rd-hero, .rd-section')
        if (sections.length) snap.addElements(Array.from(sections), { align: 'start' })

        ScrollTrigger.refresh()
      }),
    )

    return () => {
      cancelAnimationFrame(raf)
      if (snap) snap.destroy()
      if (ctx) ctx.revert() // mata timelines + ScrollTriggers de esta ruta
    }
  }, [pathname])
}
