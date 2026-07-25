import Header from './Header.jsx'
import Footer from './Footer.jsx'
import { useStickyNavbar } from '../lib/useLegacyBehaviour.js'
import { useSmoothScroll } from '../lib/useSmoothScroll.js'

export default function Layout({ children }) {
  useSmoothScroll()
  // Tras reescribir las paginas a mano ya no hay markup de Visual Composer, asi
  // que los hooks que lo parcheaban (popups, filas full-width, animaciones VC,
  // estilos !important, auto-reveal por clases vc_) dejaron de aplicar. El unico
  // comportamiento legacy que sigue vivo es la cabecera sticky (#navbar).
  // El motion del rediseno lo aporta el componente <Reveal> en cada pagina.
  useStickyNavbar()

  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  )
}
