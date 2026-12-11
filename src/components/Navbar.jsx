import { useRef } from 'react'
import { FiMoon, FiSun } from 'react-icons/fi'
import { useTheme } from '../context/ThemeContext'
import StaticGradient from './StaticGradient'

function Navbar() {
  const themeButtonRef = useRef(null)
  const { isDark, isTransitioning, toggleThemeAt } = useTheme()

  const handleThemeToggle = () => {
    if (isTransitioning || !themeButtonRef.current) return

    const rect = themeButtonRef.current.getBoundingClientRect()
    toggleThemeAt({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    })
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-[78px] overflow-hidden bg-transparent dark:bg-p-bg">
      {!isDark && (
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[100dvh]">
          <StaticGradient
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              aspectRatio: 'auto',
            }}
          />
        </div>
      )}
      <nav
        className="relative z-10 mx-auto flex h-full w-full max-w-3xl items-center justify-end px-6"
        aria-label="Main navigation"
      >
        <button
          ref={themeButtonRef}
          type="button"
          onClick={handleThemeToggle}
          disabled={isTransitioning}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          className="flex h-8 w-8 shrink-0 items-center justify-center text-p-muted transition-colors hover:text-p-text disabled:pointer-events-none"
        >
          {isDark ? (
            <FiSun className="h-[18px] w-[18px]" />
          ) : (
            <FiMoon className="h-[18px] w-[18px]" />
          )}
        </button>
      </nav>
    </header>
  )
}

export default Navbar
