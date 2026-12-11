import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import linked from '../assets/linked.png'
import { sectionVariants } from '../utils/animations'

function formatGmtOffset(date) {
  const offsetMinutes = -date.getTimezoneOffset()
  const sign = offsetMinutes >= 0 ? '+' : '-'
  const abs = Math.abs(offsetMinutes)
  const hours = Math.floor(abs / 60)
  const minutes = abs % 60

  if (minutes === 0) return `${sign}${hours}`
  return `${sign}${hours}:${String(minutes).padStart(2, '0')}`
}

function formatLocalTime(date) {
  return date.toLocaleTimeString(undefined, {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })
}

function LocalTime() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <time
      dateTime={now.toISOString()}
      className="relative z-10 ml-auto shrink-0 text-right text-[11px] font-light tabular-nums tracking-wide text-p-muted sm:text-xs"
    >
      <span className="block leading-none">// {formatLocalTime(now)}</span>
      <span className="mt-1.5 block leading-none">GMT {formatGmtOffset(now)}</span>
    </time>
  )
}

function ProfileHeader() {
  return (
    <div className="relative w-full">
      <div className="header-side-lines" aria-hidden="true" />
      <motion.div
        initial="hidden"
        animate="show"
        variants={sectionVariants}
        className="relative flex h-[88px] w-full items-center gap-5 px-6 sm:h-[74px]"
      >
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
        </div>

        <LocalTime />
      </motion.div>
    </div>
  )
}

export default ProfileHeader
