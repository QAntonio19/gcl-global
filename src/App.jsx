import { Routes, Route, Navigate } from 'react-router-dom'
import ExpLayout from './components/exp/ExpLayout.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'

// Sitio homologado al estilo brutalista. Todas las vistas comparten ExpLayout.
import Home from './pages/Home.jsx'
import GrowthDrivenDesign from './pages/GrowthDrivenDesign.jsx'
import InboundMarketing from './pages/InboundMarketing.jsx'
import ContactUs from './pages/ContactUs.jsx'
import BlogPost from './pages/BlogPost.jsx'
import Experience from './pages/Experience.jsx'

const POSTS = [
  'wave-of-social-media-overwhelms-digital-marketing-in-2018',
  'how-can-a-growth-driven-design-optimize-your-website',
  'inbound-marketing-a-coming-of-age-technique-loved-by-all',
]

export default function App() {
  return (
    <>
      <ScrollToTop />
      <ExpLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/growth-driven-design" element={<GrowthDrivenDesign />} />
          <Route path="/inbound-marketing" element={<InboundMarketing />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/experience" element={<Experience />} />
          {POSTS.map((slug) => (
            <Route key={slug} path={`/${slug}`} element={<BlogPost slug={slug} />} />
          ))}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </ExpLayout>
    </>
  )
}
