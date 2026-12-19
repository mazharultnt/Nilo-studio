import { useEffect, useRef, useState } from 'react'

// Returns a ref + a boolean that turns true once the element scrolls into view.
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  // Old browsers without IntersectionObserver: just show everything
  const [visible, setVisible] = useState(() => !('IntersectionObserver' in window))

  useEffect(() => {
    const element = ref.current
    if (!element) return

    if (!('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return { ref, visible }
}
