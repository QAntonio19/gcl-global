import { useRef, useEffect } from 'react'

// Marca un bloque para animarlo al entrar/salir del viewport.
//
// Dos modos:
//  - Por defecto (once=false): NO hace JS. Solo pone la clase .rd-reveal; el
//    motion ligado al scroll (scrub) lo controla GSAP desde useSmoothScroll,
//    animando los .rd-reveal de cada seccion (entrada escalonada -> hold ->
//    salida). Es el efecto "cada seccion aparece y se va poco a poco".
//  - once=true: aparece una vez y permanece, con un IntersectionObserver
//    simple. Para texto de lectura (articulos), donde desvanecer al scrollear
//    estorbaria.
export default function Reveal({ children, as: Tag = 'div', once = false, className = '', y, delay, ...rest }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!once) return // el resto lo maneja GSAP
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.add('is-in')
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.classList.add('is-in')
            io.unobserve(el)
          }
        })
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.05 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [once])

  return (
    <Tag
      ref={ref}
      className={`rd-reveal${once ? ' rd-reveal--once' : ''}${className ? ' ' + className : ''}`}
      {...rest}
    >
      {children}
    </Tag>
  )
}
