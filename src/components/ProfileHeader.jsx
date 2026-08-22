import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import linked from '../assets/linked.png'
import PixelRunner from './PixelRunner'
import { sectionVariants } from '../utils/animations'

function ProfileHeader() {
  const containerRef = useRef(null)
  const [hovered, setHovered] = useState(false)

  return (
    <div ref={containerRef} className="relative w-full">
      <motion.div
        initial="hidden"
        animate="show"
        variants={sectionVariants}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="relative flex h-[88px] w-full items-center gap-5 overflow-x-clip px-6 sm:h-[74px]"
      >
        <PixelRunner containerRef={containerRef} paused={hovered} />

        <a
          href="https://www.linkedin.com/in/abdullahkhannn/"
          target="_blank"
          rel="noopener noreferrer"
          className="relative z-10 h-16 w-16 shrink-0 overflow-hidden rounded-full bg-p-bg ring-1 ring-p-ring"
          aria-label="Open LinkedIn profile"
        >
          <img
            src={linked}
            alt="Profile"
            className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-110"
          />
        </a>

        <div className="relative z-10 min-w-0">
          <motion.h1
            whileHover={{ x: 4 }}
            transition={{ type: 'spring', stiffness: 220, damping: 20 }}
            className="text-3xl font-bold leading-none text-p-text sm:text-4xl"
          >
            abdullah
          </motion.h1>
          <a
            href="https://twitter.com/abduwu08"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1.5 inline-block text-sm leading-none text-p-muted hover:text-p-text"
          >
            @abduwu08
          </a>
        </div>
      </motion.div>

      <div className="section-heading-border" aria-hidden="true" />
    </div>
  )
}

export default ProfileHeader
