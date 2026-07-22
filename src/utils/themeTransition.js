import { flushSync } from 'react-dom'

export function getRevealRadius(x, y) {
  const { innerWidth: w, innerHeight: h } = window
  return Math.ceil(
    Math.max(
      Math.hypot(x, y),
      Math.hypot(w - x, y),
      Math.hypot(x, h - y),
      Math.hypot(w - x, h - y),
    ),
  )
}

function setThemeOrigin(x, y) {
  const root = document.documentElement
  root.style.setProperty('--theme-x', `${x}px`)
  root.style.setProperty('--theme-y', `${y}px`)
  root.style.setProperty('--theme-r', `${getRevealRadius(x, y)}px`)
}

const COLOR_EASE_MS = 320

export function runThemeTransition({ x, y }, applyThemeChange) {
  setThemeOrigin(x, y)

  const apply = () => {
    flushSync(applyThemeChange)
  }

  if (typeof document.startViewTransition === 'function') {
    const transition = document.startViewTransition(apply)
    return transition.finished.catch(() => {})
  }

  const root = document.documentElement
  root.classList.add('theme-color-ease')
  apply()

  return new Promise((resolve) => {
    window.setTimeout(() => {
      root.classList.remove('theme-color-ease')
      resolve()
    }, COLOR_EASE_MS)
  })
}
