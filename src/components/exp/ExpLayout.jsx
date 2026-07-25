import { useEffect } from 'react'
import ExpHeader from './ExpHeader.jsx'
import ExpFooter from './ExpFooter.jsx'
import { useSiteMotion } from '../../lib/useSiteMotion.js'

// Layout brutalista de todo el sitio homologado: header con nav + contenido +
// footer, sobre fondo negro global, con el motion GSAP/Lenis por ruta.
export default function ExpLayout({ children }) {
  useSiteMotion()

  useEffect(() => {
    document.body.classList.add('ex-site')
    return () => document.body.classList.remove('ex-site')
  }, [])

  return (
    <div className="ex">
      <ExpHeader />
      <main className="ex__main">{children}</main>
      <ExpFooter />
    </div>
  )
}
