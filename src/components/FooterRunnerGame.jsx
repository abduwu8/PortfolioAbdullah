import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react'
import { FiPlay } from 'react-icons/fi'
import standingImg from '../pixels/standing.png'
import pixelJumpGif from '../pixels/pixeljump.gif'
import { allSkillItems } from '../data/skills'

const CHAR_X = 56
const CHAR_WIDTH = 52
const CHAR_HEIGHT = 96
const OBSTACLE_SIZE = 46
const GRAVITY = 0.26
const JUMP_VELOCITY = 7.4
const BASE_SPEED = 3.0
const MAX_SPEED = 5.2

const GameContext = createContext(null)

function preloadGameAssets() {
  ;[standingImg, pixelJumpGif].forEach((src) => {
    const img = new Image()
    img.src = src
  })
  allSkillItems.forEach((item) => {
    const img = new Image()
    img.src = item.src
  })
}

function pickLogo() {
  return allSkillItems[Math.floor(Math.random() * allSkillItems.length)].src
}

function useGameEngine(onActiveChange) {
  const trackRef = useRef(null)
  const rafRef = useRef(0)
  const stateRef = useRef({
    charY: 0,
    charVy: 0,
    obstacles: [],
    lastSpawn: 0,
    speed: BASE_SPEED,
    score: 0,
    nextId: 0,
  })

  const [playing, setPlaying] = useState(false)
  const [gameOver, setGameOver] = useState(false)
  const [score, setScore] = useState(0)
  const [charY, setCharY] = useState(0)
  const [obstacles, setObstacles] = useState([])

  const resetState = useCallback(() => {
    const now = performance.now()
    stateRef.current = {
      charY: 0,
      charVy: 0,
      obstacles: [],
      lastSpawn: now + 900,
      speed: BASE_SPEED,
      score: 0,
      nextId: 0,
    }
    setScore(0)
    setCharY(0)
    setObstacles([])
    setGameOver(false)
  }, [])

  const start = useCallback(() => {
    resetState()
    setPlaying(true)
    document.querySelector('[data-footer-border]')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [resetState])

  const stop = useCallback(() => {
    setPlaying(false)
    setGameOver(false)
    resetState()
  }, [resetState])

  const jump = useCallback(() => {
    const s = stateRef.current
    if (gameOver) return
    if (!playing) return
    if (s.charY <= 0 && s.charVy === 0) {
      s.charVy = JUMP_VELOCITY
    }
  }, [playing, gameOver])

  const restart = useCallback(() => {
    resetState()
    setPlaying(true)
  }, [resetState])

  useEffect(() => {
    preloadGameAssets()
  }, [])

  useEffect(() => {
    onActiveChange?.(playing || gameOver)
  }, [playing, gameOver, onActiveChange])

  useEffect(() => {
    if (!playing && !gameOver) return

    const onKeyDown = (event) => {
      if (event.code !== 'Space') return
      event.preventDefault()
      if (gameOver) {
        restart()
        return
      }
      jump()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [playing, gameOver, jump, restart])

  useEffect(() => {
    if (!playing || gameOver) return

    const tick = (now) => {
      const s = stateRef.current
      const trackWidth = trackRef.current?.offsetWidth ?? 800

      if (s.charY > 0 || s.charVy !== 0) {
        s.charVy -= GRAVITY
        s.charY += s.charVy
        if (s.charY <= 0) {
          s.charY = 0
          s.charVy = 0
        }
      }

      s.speed = Math.min(MAX_SPEED, BASE_SPEED + s.score / 600)
      s.obstacles = s.obstacles
        .map((obstacle) => ({ ...obstacle, x: obstacle.x - s.speed }))
        .filter((obstacle) => obstacle.x > -OBSTACLE_SIZE)

      if (now - s.lastSpawn > 1900 + Math.random() * 1400) {
        s.obstacles.push({
          id: s.nextId++,
          x: trackWidth + OBSTACLE_SIZE,
          logo: pickLogo(),
        })
        s.lastSpawn = now
      }

      s.score += 1

      const charLeft = CHAR_X + 12
      const charRight = CHAR_X + CHAR_WIDTH - 10
      const charBottom = s.charY

      for (const obstacle of s.obstacles) {
        const obstacleLeft = obstacle.x + 5
        const obstacleRight = obstacle.x + OBSTACLE_SIZE - 5

        if (
          charRight > obstacleLeft &&
          charLeft < obstacleRight &&
          charBottom < OBSTACLE_SIZE - 10
        ) {
          setGameOver(true)
          setPlaying(false)
          break
        }
      }

      setCharY(s.charY)
      setObstacles([...s.obstacles])
      setScore(Math.floor(s.score / 20))

      rafRef.current = requestAnimationFrame(tick)
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [playing, gameOver])

  return {
    trackRef,
    playing,
    gameOver,
    score,
    charY,
    obstacles,
    start,
    stop,
    restart,
    jump,
  }
}

export function FooterRunnerProvider({ children, onActiveChange }) {
  const game = useGameEngine(onActiveChange)
  return <GameContext.Provider value={game}>{children}</GameContext.Provider>
}

function useFooterRunner() {
  const context = useContext(GameContext)
  if (!context) throw new Error('useFooterRunner must be used within FooterRunnerProvider')
  return context
}

export function FooterRunnerPanel() {
  const { playing, gameOver, score, start, restart, stop } = useFooterRunner()
  const [motionOk, setMotionOk] = useState(true)

  useEffect(() => {
    setMotionOk(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])

  if (!motionOk) {
    return (
      <div className="footer-art-meta-col footer-art-meta-right hidden font-sans text-p-text sm:block">
        <p className="footer-runner-hint">runner unavailable</p>
      </div>
    )
  }

  return (
    <>
      <div className="footer-art-meta-col footer-art-meta-right hidden font-sans text-p-text sm:block">
        {!playing && !gameOver && (
          <>
            <button
              type="button"
              onClick={start}
              className="footer-art-meta-link inline-flex items-center gap-1.5 text-left underline decoration-p-line underline-offset-[3px] transition-colors hover:text-p-muted"
            >
              <FiPlay aria-hidden="true" className="shrink-0" />
              play dinosaur game
            </button>
            <p className="footer-runner-hint">space to jump</p>
          </>
        )}

        {(playing || gameOver) && (
          <div className="footer-runner-hud">
            <p className="footer-runner-hud-label">Score</p>
            <p className="footer-runner-hud-score">{score}</p>
            <button
              type="button"
              onClick={stop}
              className="footer-art-meta-link footer-runner-hud-action"
            >
              {gameOver ? 'close' : 'stop'}
            </button>
          </div>
        )}
      </div>

      {gameOver && (
        <button
          type="button"
          onClick={restart}
          className="footer-art-meta-link footer-game-over hidden font-sans sm:block"
        >
          play again
        </button>
      )}
    </>
  )
}

export function FooterRunnerStage() {
  const { trackRef, playing, gameOver, charY, obstacles } = useFooterRunner()

  if (!playing && !gameOver) return null

  return (
    <div className="footer-game-stage hidden sm:block">
      <div ref={trackRef} className="footer-game-track" aria-label="Pixel runner game">
        <div
          className="footer-game-char"
          style={{ transform: `translate3d(${CHAR_X}px, ${-charY}px, 0)` }}
        >
          {gameOver ? (
            <img src={standingImg} alt="" className="footer-game-sprite" draggable={false} />
          ) : (
            <img src={pixelJumpGif} alt="" className="footer-game-sprite" draggable={false} />
          )}
        </div>

        {obstacles.map((obstacle) => (
          <img
            key={obstacle.id}
            src={obstacle.logo}
            alt=""
            className="footer-game-obstacle"
            style={{ transform: `translate3d(${obstacle.x}px, 0, 0)` }}
            draggable={false}
          />
        ))}
      </div>
    </div>
  )
}
