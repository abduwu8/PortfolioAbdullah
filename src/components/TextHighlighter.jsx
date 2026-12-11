import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react'
import { animate, motion, useMotionTemplate, useMotionValue } from 'framer-motion'

const defaultTransition = { duration: 0.9, delay: 0, ease: [0.22, 1, 0.36, 1] }

const observed = new Map()
let revealObserver = null
let revealQueueUntil = 0
const REVEAL_GAP_MS = 520

function revealRootMargin() {
  const topCut = 96
  const bottomCut = Math.max(0, window.innerHeight - 460)
  return `-${topCut}px 0px -${bottomCut}px 0px`
}

function ensureRevealObserver() {
  if (revealObserver) revealObserver.disconnect()

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        const callback = observed.get(entry.target)
        if (!callback) return
        callback()
        revealObserver.unobserve(entry.target)
        observed.delete(entry.target)
      })
    },
    { root: null, rootMargin: revealRootMargin(), threshold: 0.25 },
  )

  observed.forEach((_, element) => revealObserver.observe(element))
}

function observeReveal(element, callback) {
  observed.set(element, callback)
  if (!revealObserver) ensureRevealObserver()
  else revealObserver.observe(element)

  return () => {
    observed.delete(element)
    revealObserver?.unobserve(element)
  }
}

function claimRevealDelay() {
  const now = performance.now()
  const start = Math.max(now, revealQueueUntil)
  revealQueueUntil = start + REVEAL_GAP_MS
  return (start - now) / 1000
}

if (typeof window !== 'undefined') {
  window.addEventListener('resize', () => {
    if (observed.size === 0) {
      revealObserver?.disconnect()
      revealObserver = null
      return
    }
    ensureRevealObserver()
  })
}

function getBackgroundPosition(direction) {
  switch (direction) {
    case 'rtl':
      return '100% 0%'
    case 'btt':
      return '0% 100%'
    default:
      return '0% 0%'
  }
}

const TextHighlighter = forwardRef(function TextHighlighter(
  {
    children,
    as: ElementTag = 'span',
    triggerType = 'inView',
    transition = defaultTransition,
    useInViewOptions: _useInViewOptions,
    className,
    highlightColor = 'hsl(25, 90%, 80%)',
    direction = 'ltr',
    ...props
  },
  ref,
) {
  const componentRef = useRef(null)
  const revealDelay = useRef(null)
  const [isAnimating, setIsAnimating] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [revealed, setRevealed] = useState(false)
  const [currentDirection, setCurrentDirection] = useState(direction)
  const progress = useMotionValue(0)

  useEffect(() => {
    setCurrentDirection(direction)
  }, [direction])

  useEffect(() => {
    if (triggerType !== 'inView' || revealed) return undefined
    const element = componentRef.current
    if (!element) return undefined

    return observeReveal(element, () => setRevealed(true))
  }, [triggerType, revealed])

  useImperativeHandle(ref, () => ({
    animate: (animationDirection) => {
      if (animationDirection) setCurrentDirection(animationDirection)
      setIsAnimating(true)
    },
    reset: () => setIsAnimating(false),
  }))

  const shouldAnimate =
    triggerType === 'hover'
      ? isHovered
      : triggerType === 'inView'
        ? revealed
        : triggerType === 'ref'
          ? isAnimating
          : triggerType === 'auto'

  useEffect(() => {
    if (!shouldAnimate) return undefined
    if (triggerType === 'inView' && revealDelay.current == null) {
      revealDelay.current = claimRevealDelay()
    }

    const controls = animate(progress, 100, {
      duration: transition?.duration ?? 0.9,
      delay: triggerType === 'inView' ? revealDelay.current : (transition?.delay ?? 0),
      ease: [0.22, 1, 0.36, 1],
    })

    return () => controls.stop()
  }, [shouldAnimate, progress, transition, triggerType])

  const isVertical = currentDirection === 'ttb' || currentDirection === 'btt'
  const backgroundSize = useMotionTemplate`${isVertical ? 100 : progress}% ${isVertical ? progress : 100}%`
  const backgroundPosition = useMemo(
    () => getBackgroundPosition(currentDirection),
    [currentDirection],
  )

  const highlightStyle = {
    backgroundImage: `linear-gradient(${highlightColor}, ${highlightColor})`,
    backgroundRepeat: 'no-repeat',
    backgroundPosition,
    backgroundSize,
    boxDecorationBreak: 'clone',
    WebkitBoxDecorationBreak: 'clone',
  }

  return (
    <ElementTag
      ref={componentRef}
      onMouseEnter={() => {
        if (triggerType === 'hover') setIsHovered(true)
      }}
      onMouseLeave={() => {
        if (triggerType === 'hover') setIsHovered(false)
      }}
      {...props}
    >
      <motion.span
        className={className ? `inline ${className}` : 'inline'}
        style={highlightStyle}
      >
        {children}
      </motion.span>
    </ElementTag>
  )
})

export default TextHighlighter
