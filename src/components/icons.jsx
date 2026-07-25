// Iconos inline minimos para las paginas reescritas. Trazo unico, heredan color.

export function ArrowRight(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function PlayGlyph(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M8 5v14l11-7L8 5Z" />
    </svg>
  )
}

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' }

export function WhatsAppGlyph(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3Z" {...stroke} />
      <path d="M9 8.5c0 3 2.5 5.5 5.5 5.5.6 0 1-.5 1-1l-1.6-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1L10.3 8c-.6 0-1 .4-1 .5Z" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function PhoneGlyph(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M5 4h3l2 5-2 1.5a12 12 0 0 0 5.5 5.5L18 14l5 2v3a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2Z" {...stroke} />
    </svg>
  )
}

export function MenuGlyph(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" {...stroke} />
    </svg>
  )
}

export function CloseGlyph(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M6 6l12 12M18 6 6 18" {...stroke} />
    </svg>
  )
}

export const contactIcons = {
  pin: (p) => (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...p}>
      <path d="M12 21s7-5.7 7-11a7 7 0 1 0-14 0c0 5.3 7 11 7 11Z" {...stroke} />
      <circle cx="12" cy="10" r="2.5" {...stroke} />
    </svg>
  ),
  chat: (p) => (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...p}>
      <path d="M4 5h16v11H8l-4 4V5Z" {...stroke} />
    </svg>
  ),
  mail: (p) => (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...p}>
      <rect x="3" y="5" width="18" height="14" rx="2" {...stroke} />
      <path d="m4 7 8 6 8-6" {...stroke} />
    </svg>
  ),
  star: (p) => (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...p}>
      <path d="m12 3 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9 6.8 19.2l1-5.8L3.5 9.2l5.9-.9L12 3Z" {...stroke} />
    </svg>
  ),
}
