import { useEffect, useRef, useState } from 'react'
import standingImg from '../pixels/standing.png'
import run1 from '../pixels/run1.png'
import run2 from '../pixels/run2.png'
import run3 from '../pixels/run3.png'
import run4 from '../pixels/run4.png'

const RUN_FRAMES = [run1, run2, run3, run4]
const RUN_SPEED_PX_PER_SEC = 210
const RUN_FRAME_MS = 95
const SPRITE_OFFSET = 80
const MAX_FRAME_DT = 0.05

function preloadImages() {
  ;[standingImg, ...RUN_FRAMES].forEach((src) => {
    const img = new Image()
    img.src = src
  })
}

function PixelRunner({ paused = false, containerRef }) {
  const trackRef = useRef(null)
  const charRef = useRef(null)
  const standingRef = useRef(null)
  const runRefs = useRef([])
  const pausedRef = useRef(paused)
  const activeRef = useRef(false)
  const [active, setActive] = useState(false)
  const [enabled, setEnabled] = useState(false)
  const state = useRef({
    charX: -SPRITE_OFFSET,
    frameIndex: 0,
    lastFrameTime: 0,
    lastTick: 0,
    hasCompleted: false,
  })

  pausedRef.current = paused
  activeRef.current = active

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return

    preloadImages()
    setEnabled(true)
  }, [])

  useEffect(() => {
    const target = containerRef?.current
    if (!target) return

    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { threshold: 0.15, rootMargin: '0px' },
    )

    observer.observe(target)
    return () => observer.disconnect()
  }, [containerRef])

  useEffect(() => {
    if (active) return

    const s = state.current
    s.charX = -SPRITE_OFFSET
    s.frameIndex = 0
    s.lastFrameTime = 0
    s.lastTick = 0
    s.hasCompleted = false
  }, [active])

  useEffect(() => {
    if (!enabled) return

    const applySprites = (isPaused, isComplete) => {
      const standingEl = standingRef.current
      if (standingEl) {
        standingEl.style.display = isPaused || isComplete ? 'block' : 'none'
      }

      runRefs.current.forEach((runEl, index) => {
        if (!runEl) return
        runEl.style.display =
          !isPaused && !isComplete && state.current.frameIndex === index ? 'block' : 'none'
      })
    }

    let rafId = 0

    const tick = (now) => {
      const s = state.current
      const isPaused = pausedRef.current
      const isActive = activeRef.current
      const trackWidth = trackRef.current?.offsetWidth ?? 0
      const exitX = trackWidth + SPRITE_OFFSET

      if (isActive && !s.hasCompleted && !isPaused && trackWidth > 0) {
        const dt = s.lastTick ? Math.min((now - s.lastTick) / 1000, MAX_FRAME_DT) : 1 / 60
        s.charX += RUN_SPEED_PX_PER_SEC * dt
        if (s.charX >= exitX) {
          s.charX = exitX - SPRITE_OFFSET / 2
          s.hasCompleted = true
        }

        if (now - s.lastFrameTime >= RUN_FRAME_MS) {
          s.frameIndex = (s.frameIndex + 1) % RUN_FRAMES.length
          s.lastFrameTime = now
        }
      }

      s.lastTick = now

      const char = charRef.current
      if (char) {
        char.style.transform = `translate3d(${s.charX}px, 0, 0)`
      }

      applySprites(isPaused, s.hasCompleted)

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [enabled])

  if (!enabled) return null

  return (
    <div
      ref={trackRef}
      className={`pixel-runner-track ${active ? 'is-active' : ''}`}
      aria-hidden="true"
    >
      <div ref={charRef} className="pixel-runner-char">
        <img
          ref={standingRef}
          src={standingImg}
          alt=""
          className="pixel-runner-sprite"
          style={{ display: 'none' }}
          draggable={false}
        />
        {RUN_FRAMES.map((frame, index) => (
          <img
            key={frame}
            ref={(el) => {
              runRefs.current[index] = el
            }}
            src={frame}
            alt=""
            className="pixel-runner-sprite"
            style={{ display: index === 0 ? 'block' : 'none' }}
            draggable={false}
          />
        ))}
      </div>
    </div>
  )
}

export default PixelRunner
