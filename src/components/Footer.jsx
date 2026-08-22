import { useCallback, useRef, useState } from 'react'
import { LuCopyright } from 'react-icons/lu'
import borderArt from '../pixels/border.png'
import {
  FooterRunnerPanel,
  FooterRunnerProvider,
  FooterRunnerStage,
} from './FooterRunnerGame'

const inspirations = [
  { name: 'chanhdai', href: 'https://chanhdai.com/' },
  { name: 'ramx', href: 'https://ramx.in/' },
]

function Footer() {
  const containerRef = useRef(null)
  const [glow, setGlow] = useState({ x: 50, y: 50, active: false })
  const [gameActive, setGameActive] = useState(false)

  const handleGameActiveChange = useCallback((active) => {
    setGameActive(active)
    if (active) setGlow((current) => ({ ...current, active: false }))
  }, [])

  const handlePointerMove = useCallback(
    (event) => {
      if (gameActive) return

      const bounds = containerRef.current?.getBoundingClientRect()
      if (!bounds) return

      const x = ((event.clientX - bounds.left) / bounds.width) * 100
      const y = ((event.clientY - bounds.top) / bounds.height) * 100

      setGlow({ x, y, active: true })
    },
    [gameActive],
  )

  const handlePointerLeave = useCallback(() => {
    setGlow((current) => ({ ...current, active: false }))
  }, [])

  const glowStyle = {
    '--glow-x': `${glow.x}%`,
    '--glow-y': `${glow.y}%`,
  }

  const imageClassName =
    'footer-border-art pointer-events-none block w-full max-w-none select-none'

  return (
    <FooterRunnerProvider onActiveChange={handleGameActiveChange}>
      <footer className="relative w-full">
        <div
          ref={containerRef}
          className={`footer-art-wrap ${glow.active ? 'is-glowing' : ''} ${gameActive ? 'is-game-active' : ''}`}
          style={glowStyle}
          onMouseMove={handlePointerMove}
          onMouseLeave={handlePointerLeave}
        >
          <div className="footer-art-meta">
            <div className="footer-art-meta-col footer-art-meta-left font-sans text-p-text">
              <p>inspired by :</p>
              <ul>
                {inspirations.map((item) => (
                  <li key={item.name}>
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="footer-art-meta-link underline decoration-p-line underline-offset-[3px] transition-colors hover:text-p-muted"
                      >
                        {item.name}
                      </a>
                    ) : (
                      <span className="underline decoration-p-line underline-offset-[3px]">
                        {item.name}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <FooterRunnerPanel />
          </div>

          <div className="footer-art-stack">
            <img
              src={borderArt}
              alt=""
              aria-hidden="true"
              className={imageClassName}
              draggable={false}
            />
            <img
              src={borderArt}
              alt=""
              aria-hidden="true"
              className={`${imageClassName} footer-border-art-glow`}
              draggable={false}
            />
          </div>
        </div>

        <div className="footer-game-anchor">
          <FooterRunnerStage />
          <div
            data-footer-border
            className="pointer-events-none h-px w-full bg-p-line sm:relative sm:left-1/2 sm:w-screen sm:-translate-x-1/2"
            aria-hidden="true"
          />
        </div>

        <div className="footer-bottom-space relative left-1/2 w-screen -translate-x-1/2">
          <p className="footer-copyright font-sans text-p-text">
            <LuCopyright aria-hidden="true" className="footer-copyright-icon" />
            Abdullah Khan. All rights reserved.
          </p>
        </div>
      </footer>
    </FooterRunnerProvider>
  )
}

export default Footer
