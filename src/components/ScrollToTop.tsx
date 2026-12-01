import { useEffect } from 'react'
import { useLocation } from 'react-router'

// Revient en haut de page à chaque changement de route
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pathname])
  return null
}

export default ScrollToTop
