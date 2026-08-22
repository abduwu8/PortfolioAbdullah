import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { createPortal } from 'react-dom'

const FOOTER_START_SELECTOR = '[data-footer-start]'
const FADE_MIN = 720

function updateGuideLineFade() {
  const footerStart = document.querySelector(FOOTER_START_SELECTOR)
  if (!footerStart) {
    document.documentElement.style.removeProperty('--guide-vline-bottom')
    document.documentElement.style.removeProperty('--guide-vline-fade')
    return
  }

  const { top: footerStartTop } = footerStart.getBoundingClientRect()
  const viewportHeight = window.innerHeight

  if (footerStartTop >= viewportHeight) {
    document.documentElement.style.setProperty('--guide-vline-bottom', '0px')
    document.documentElement.style.setProperty('--guide-vline-fade', '0px')
    return
  }

  const bottom = Math.max(0, viewportHeight - footerStartTop)
  const visibleLineHeight = Math.max(0, footerStartTop - 78)
  const fade =
    visibleLineHeight > 0 ? Math.max(FADE_MIN, visibleLineHeight) : 0

  document.documentElement.style.setProperty('--guide-vline-bottom', `${bottom}px`)
  document.documentElement.style.setProperty('--guide-vline-fade', `${fade}px`)
}

function GuideLines() {
  const { pathname } = useLocation()

  useEffect(() => {
    updateGuideLineFade()

    window.addEventListener('scroll', updateGuideLineFade, { passive: true })
    window.addEventListener('resize', updateGuideLineFade)

    const footerStart = document.querySelector(FOOTER_START_SELECTOR)
    const observer =
      footerStart &&
      new ResizeObserver(() => {
        updateGuideLineFade()
      })

    observer?.observe(footerStart)
    observer?.observe(document.body)

    const raf = requestAnimationFrame(updateGuideLineFade)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', updateGuideLineFade)
      window.removeEventListener('resize', updateGuideLineFade)
      observer?.disconnect()
      document.documentElement.style.removeProperty('--guide-vline-bottom')
      document.documentElement.style.removeProperty('--guide-vline-fade')
    }
  }, [pathname])

  return createPortal(
    <div className="guide-lines-root" aria-hidden="true">
      <div className="guide-vline guide-vline-inner guide-vline-inner-left" />
      <div className="guide-vline guide-vline-inner guide-vline-inner-right" />
      <div className="guide-vline guide-vline-outer guide-vline-outer-left" />
      <div className="guide-vline guide-vline-outer guide-vline-outer-right" />
    </div>,
    document.body,
  )
}

export default GuideLines
