import { useRef } from 'react'
import { FiMoon, FiSun } from 'react-icons/fi'
import { useTheme } from '../context/ThemeContext'

function ThemeToggle() {
  const buttonRef = useRef(null)
  const { isDark, isTransitioning, toggleThemeAt } = useTheme()

  const handleClick = () => {
    if (isTransitioning || !buttonRef.current) return

    const rect = buttonRef.current.getBoundingClientRect()
    toggleThemeAt({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    })
  }

  return (
    <div className="pointer-events-none absolute inset-x-0 top-5 z-20 flex justify-center sm:top-6">
      <div className="flex w-full max-w-3xl justify-end px-6">
        <button
          ref={buttonRef}
          type="button"
          onClick={handleClick}
          disabled={isTransitioning}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          className="pointer-events-auto flex h-8 w-8 items-center justify-center text-p-text opacity-80 transition-opacity hover:opacity-100 disabled:pointer-events-none"
        >
          {isDark ? <FiSun className="h-[18px] w-[18px]" /> : <FiMoon className="h-[18px] w-[18px]" />}
        </button>
      </div>
    </div>
  )
}

export default ThemeToggle
