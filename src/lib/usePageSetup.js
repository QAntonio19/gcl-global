import { useEffect } from 'react'

// Replicates what WordPress did per page: sets <title> and the <body> classes,
// which several theme/Visual Composer rules depend on (.home, .page-id-N, ...).
export function usePageSetup(title, bodyClass = '') {
  useEffect(() => {
    if (title) document.title = title
  }, [title])

  useEffect(() => {
    if (!bodyClass) return
    const previous = document.body.className
    document.body.className = bodyClass
    return () => {
      document.body.className = previous
    }
  }, [bodyClass])
}
