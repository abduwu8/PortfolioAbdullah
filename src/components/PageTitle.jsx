import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { sectionVariants } from '../utils/animations'
import PixelRunner from './PixelRunner'

function PageTitle({ title, subtitle }) {
  const containerRef = useRef(null)
  const [hovered, setHovered] = useState(false)

  return (
    <div ref={containerRef} className="relative w-full">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.5 }}
        variants={sectionVariants}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="relative flex min-h-[88px] w-full items-center overflow-x-clip px-6 py-6 sm:min-h-[74px]"
      >
        <PixelRunner containerRef={containerRef} paused={hovered} />

        <div className="relative z-10 min-w-0">
          <h1 className="text-2xl font-bold leading-tight text-p-text sm:text-3xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-2 text-sm leading-snug text-p-muted">{subtitle}</p>
          )}
        </div>
      </motion.div>

      <div className="section-heading-border" aria-hidden="true" />
    </div>
  )
}

export default PageTitle
