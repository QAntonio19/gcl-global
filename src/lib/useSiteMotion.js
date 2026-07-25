import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(ScrollTrigger, SplitText)

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const EASE = 'power4.out'

// Motion brutalista para TODO el sitio homologado. Lenis persiste entre rutas;
// el resto del motion se reconstruye en cada cambio de ruta escaneando los
// data-attributes del DOM nuevo. Convenciones:
//   [data-ex-title]     titular gigante: char-reveal con mascara
//   [data-ex-line]      titular mediano: char-reveal
//   [data-ex-reveal]    bloque: fade + subida
//   [data-ex-count]     contador 0 -> valor
//   [data-ex-parallax]  contenedor con <img> que hace parallax
//   [data-ex-manifesto] parrafo con .ex-word que se "encienden" (scrub)
//   [data-ex-marquee]   banda infinita
export function useSiteMotion() {
  const { pathname } = useLocation()
  const lenisRef = useRef(null)

  // Lenis + ticker (una vez)
  useEffect(() => {
    if (reduced()) return
    const lenis = new Lenis({ duration: 1.1, easing: (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)), wheelMultiplier: 0.95 })
    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => { gsap.ticker.remove(tick); lenis.destroy(); lenisRef.current = null }
  }, [])

  // Motion por ruta
  useEffect(() => {
    if (reduced()) {
      document.querySelectorAll('[data-ex-count]').forEach((el) => { el.textContent = el.getAttribute('data-ex-count') })
      return
    }
    if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true })

    let ctx
    const raf = requestAnimationFrame(() => requestAnimationFrame(() => {
      ctx = gsap.context(() => {
        // Titulares gigantes
        gsap.utils.toArray('[data-ex-title]').forEach((el) => {
          const s = new SplitText(el, { type: 'chars', charsClass: 'ex-char', mask: 'chars', smartWrap: true })
          gsap.from(s.chars, { yPercent: 115, duration: 1, ease: EASE, stagger: 0.03, scrollTrigger: { trigger: el, start: 'top 90%' } })
        })
        // Titulares medianos
        gsap.utils.toArray('[data-ex-line]').forEach((el) => {
          const s = new SplitText(el, { type: 'chars', charsClass: 'ex-char', mask: 'chars', smartWrap: true })
          gsap.from(s.chars, { yPercent: 115, duration: 0.8, ease: EASE, stagger: 0.02, scrollTrigger: { trigger: el, start: 'top 90%' } })
        })
        // Reveals
        gsap.utils.toArray('[data-ex-reveal]').forEach((el) => {
          gsap.from(el, { y: 42, opacity: 0, duration: 0.9, ease: EASE, scrollTrigger: { trigger: el, start: 'top 92%' } })
        })
        // Manifiesto highlight
        const words = document.querySelectorAll('[data-ex-manifesto] .ex-word')
        if (words.length) {
          gsap.set(words, { color: 'rgba(20,19,14,0.24)' })
          gsap.to(words, {
            color: (i, el) => (el.classList.contains('ex-word--key') ? '#b35c00' : '#16150f'),
            ease: 'none', stagger: 0.5,
            scrollTrigger: { trigger: document.querySelector('[data-ex-manifesto]'), start: 'top 75%', end: 'bottom 60%', scrub: true },
          })
        }
        // Parallax
        gsap.utils.toArray('[data-ex-parallax] img').forEach((img) => {
          gsap.fromTo(img, { yPercent: -12 }, { yPercent: 12, ease: 'none', scrollTrigger: { trigger: img.closest('[data-ex-parallax]'), start: 'top bottom', end: 'bottom top', scrub: true } })
        })
        // Contadores + entrada animada de cada cifra (sube, escala "pop", cuenta),
        // en cascada (stagger por indice).
        gsap.utils.toArray('[data-ex-count]').forEach((el, i) => {
          const end = parseFloat(el.getAttribute('data-ex-count'))
          const box = el.closest('.ex-stat') || el
          const val = box.querySelector('.ex-stat__value') || el
          const start = 'top 88%'
          const delay = i * 0.09
          gsap.from(box, { y: 34, opacity: 0, duration: 0.7, ease: EASE, delay, scrollTrigger: { trigger: box, start } })
          gsap.fromTo(val, { scale: 0.72, transformOrigin: 'center bottom' },
            { scale: 1, duration: 0.9, ease: 'back.out(1.7)', delay, scrollTrigger: { trigger: box, start } })
          const obj = { v: 0 }
          gsap.to(obj, { v: end, duration: 1.5, ease: 'power2.out', delay, scrollTrigger: { trigger: box, start }, onUpdate: () => { el.textContent = Math.round(obj.v) } })
        })
        // Home — cine inbound: la escena se fija y cada fase entra/sale al
        // scrollear (reversible). Palabra gigante rellena de imagen.
        gsap.utils.toArray('[data-ex-cin]').forEach((cin) => {
          const stage = cin.querySelector('.ex-cin__stage')
          const slides = gsap.utils.toArray(cin.querySelectorAll('.ex-cin__slide'))
          const ticks = gsap.utils.toArray(cin.querySelectorAll('.ex-cin__tick'))
          const n = slides.length
          if (!n || !stage) return
          stage.classList.add('is-live')
          gsap.set(slides, { opacity: 0, y: 34, scale: 0.98 })
          gsap.set(slides[0], { opacity: 1, y: 0, scale: 1 })
          const lit = (idx) => ticks.forEach((t, i) => t.classList.toggle('is-on', i <= idx))
          lit(0)

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: cin, start: 'top top',
              end: () => '+=' + n * Math.min(window.innerHeight, 900),
              pin: stage, pinSpacing: true, scrub: 0.6,
              // El pin agrega scroll virtual: debe refrescarse ANTES que los
              // reveals de abajo para que sus posiciones cuenten ese espacio y
              // no se disparen antes de tiempo.
              refreshPriority: 1,
              onUpdate: (self) => lit(Math.min(n - 1, Math.floor(self.progress * n + 0.0001))),
            },
          })
          // Salida completa antes de que entre la siguiente (solape minimo):
          // asi solo se ve una fase a la vez, concentrica y limpia.
          for (let i = 0; i < n - 1; i++) {
            tl.to(slides[i], { opacity: 0, y: -34, scale: 1.02, ease: 'power2.in', duration: 0.45 })
              .fromTo(slides[i + 1], { opacity: 0, y: 34, scale: 0.98 },
                { opacity: 1, y: 0, scale: 1, ease: 'power2.out', duration: 0.45 }, '>-0.14')
          }
        })

        // GDD — grafica ROI: se "dibuja" (barrido izq->der), pines con pop,
        // etiquetas fade-in en cascada.
        gsap.utils.toArray('[data-ex-roi]').forEach((svg) => {
          const wipe = svg.querySelector('.roi-wipe')
          const pins = svg.querySelectorAll('.roi-pin')
          const bars = svg.querySelectorAll('.roi-bar')
          const labels = svg.querySelectorAll('.roi-label')
          const tl = gsap.timeline({ scrollTrigger: { trigger: svg, start: 'top 78%' } })
          if (wipe) tl.fromTo(wipe, { attr: { width: 0 } }, { attr: { width: 700 }, duration: 1.2, ease: 'power2.inOut' }, 0)
          if (labels.length) tl.from(labels, { opacity: 0, y: 12, duration: 0.5, ease: EASE, stagger: 0.12 }, 0.35)
          if (pins.length) tl.from(pins, { opacity: 0, scale: 0, transformOrigin: 'center bottom', duration: 0.55, ease: 'back.out(2)', stagger: 0.18 }, 0.6)
          if (bars.length) tl.from(bars, { opacity: 0, scaleX: 0, transformOrigin: 'left center', duration: 0.45, ease: 'power3.out', stagger: 0.18 }, 0.75)
        })

        // Studio — riel horizontal: relleno + nodos en cascada (scrub)
        gsap.utils.toArray('[data-ex-rail]').forEach((rail) => {
          const fill = rail.querySelector('.ex-rail__fill')
          const nodes = gsap.utils.toArray(rail.querySelectorAll('.ex-rail__node'))
          gsap.fromTo(fill, { scaleX: 0 }, {
            scaleX: 1, ease: 'none',
            scrollTrigger: {
              trigger: rail, start: 'top 80%', end: 'bottom 60%', scrub: 0.6,
              onUpdate: (self) => {
                const p = self.progress
                nodes.forEach((n, i) => n.classList.toggle('is-on', p >= (i / nodes.length) * 0.9 - 0.02))
              },
            },
          })
        })

        // Inbound — acordeon: fila activa cuando cruza el centro del viewport
        gsap.utils.toArray('[data-ex-stack] .ex-stack__row').forEach((row) => {
          ScrollTrigger.create({
            trigger: row, start: 'top 62%', end: 'bottom 45%',
            onToggle: (self) => row.classList.toggle('is-active', self.isActive),
          })
        })

        // Marquee
        const track = document.querySelector('[data-ex-marquee]')
        if (track) {
          const loop = gsap.to(track, { xPercent: -50, duration: 22, ease: 'none', repeat: -1 })
          ScrollTrigger.create({
            trigger: track, start: 'top bottom', end: 'bottom top',
            onUpdate: (self) => { const v = 1 + Math.min(Math.abs(self.getVelocity()) / 1200, 4); gsap.to(loop, { timeScale: v, duration: 0.3, overwrite: true }) },
          })
        }
        ScrollTrigger.refresh()
      })
    }))

    return () => { cancelAnimationFrame(raf); if (ctx) ctx.revert() }
  }, [pathname])
}
