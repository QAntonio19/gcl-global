import { useEffect } from 'react'

// Ports the original inline jQuery behaviours to React, without jQuery.

// Sticky header: adds .sticky-animate to #navbar past the scroll threshold.
export function useStickyNavbar() {
  useEffect(() => {
    const navbar = document.getElementById('navbar')
    if (!navbar) return
    const threshold = navbar.offsetTop + 50
    const onScroll = () => {
      navbar.classList.toggle('sticky-animate', window.pageYOffset >= threshold)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
}
