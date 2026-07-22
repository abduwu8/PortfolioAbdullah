import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { runThemeTransition } from '../utils/themeTransition.js'

const ThemeContext = createContext(null)

function getInitialTheme() {
  if (typeof window === 'undefined') return 'light'
  return localStorage.getItem('theme') === 'dark' ? 'dark' : 'light'
}

function applyThemeClass(theme) {
  document.documentElement.classList.toggle('dark', theme === 'dark')
  localStorage.setItem('theme', theme)
}

function prefersReducedMotion() {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const busyRef = useRef(false)

  useEffect(() => {
    applyThemeClass(theme)
  }, [theme])

  const toggleThemeAt = useCallback(
    ({ x, y }) => {
      if (busyRef.current) return

      const nextTheme = theme === 'dark' ? 'light' : 'dark'

      if (prefersReducedMotion()) {
        applyThemeClass(nextTheme)
        setTheme(nextTheme)
        return
      }

      busyRef.current = true
      setIsTransitioning(true)

      runThemeTransition({ x, y }, () => {
        applyThemeClass(nextTheme)
        setTheme(nextTheme)
      }).finally(() => {
        busyRef.current = false
        setIsTransitioning(false)
      })
    },
    [theme],
  )

  const value = useMemo(
    () => ({
      theme,
      isDark: theme === 'dark',
      isTransitioning,
      toggleThemeAt,
    }),
    [theme, isTransitioning, toggleThemeAt],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider')
  }
  return context
}
