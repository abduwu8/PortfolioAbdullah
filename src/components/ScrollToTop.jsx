import { useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

function ScrollToTop() {
  const location = useLocation()
  const navigate = useNavigate()
  const skipReset = useRef(false)

  useEffect(() => {
    if (skipReset.current) {
      skipReset.current = false
      return
    }

    const targetId = location.state?.scrollTo || location.hash.replace(/^#/, '')

    if (targetId) {
      const element = document.getElementById(targetId)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      } else {
        window.scrollTo(0, 0)
      }

      if (location.hash) {
        skipReset.current = true
        navigate(
          { pathname: location.pathname, search: location.search },
          { replace: true, state: location.state },
        )
      }
      return
    }

    window.scrollTo(0, 0)
  }, [location, navigate])

  return null
}

export default ScrollToTop
