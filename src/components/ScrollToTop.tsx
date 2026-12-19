import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Jump back to the top whenever the page (not just the filters) changes
function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

export default ScrollToTop
