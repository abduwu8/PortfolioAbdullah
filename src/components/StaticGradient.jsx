import { useEffect, useState } from 'react'

// Static gradient exported from FeralUI. Place <StaticGradient /> inside any React page.
// Give the parent a height to fill it, or use the exported aspect ratio.
const NAME = 'Persimmon cream'
const BACKGROUND = 'linear-gradient(180deg in oklab, #F8DDD2 0%, #FDF3EE 32%, #FFF9F6 68%)'
const FALLBACK = 'linear-gradient(180deg, #F8DDD2 0%, #FDF3EE 32%, #FFF9F6 68%)'
const BLUR = 6
const GRAIN = 10
const WIDTH = 2048
const HEIGHT = 1506
const TILE = 256

let grainTile = null

function makeGrainTile() {
  if (grainTile) return grainTile
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = TILE
  const context = canvas.getContext('2d')
  if (!context) return ''
  const image = context.createImageData(TILE, TILE)
  for (let i = 0; i < image.data.length; i += 4) {
    const value = Math.round(((Math.random() + Math.random()) / 2) * 255)
    image.data[i] = image.data[i + 1] = image.data[i + 2] = value
    image.data[i + 3] = 255
  }
  context.putImageData(image, 0, 0)
  grainTile = canvas.toDataURL()
  return grainTile
}

export default function StaticGradient({ className, style }) {
  const [noise, setNoise] = useState('')

  useEffect(() => {
    if (GRAIN > 0) setNoise(makeGrainTile())
  }, [])

  const fill = {
    position: 'absolute',
    inset: 0,
    filter: BLUR ? `blur(${BLUR}px)` : undefined,
    transform: BLUR ? `scale(${1 + BLUR / 200})` : undefined,
  }

  return (
    <div
      className={className}
      role="img"
      aria-label={NAME}
      style={{
        position: 'relative',
        display: 'block',
        overflow: 'hidden',
        width: '100%',
        aspectRatio: `${WIDTH} / ${HEIGHT}`,
        ...style,
      }}
    >
      <div aria-hidden="true" style={{ ...fill, background: FALLBACK }} />
      <div aria-hidden="true" style={{ ...fill, background: BACKGROUND }} />
      {GRAIN > 0 && noise && (
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            backgroundImage: `url(${noise})`,
            backgroundSize: `${TILE}px ${TILE}px`,
            imageRendering: 'pixelated',
            mixBlendMode: 'overlay',
            opacity: GRAIN / 200,
          }}
        />
      )}
    </div>
  )
}
