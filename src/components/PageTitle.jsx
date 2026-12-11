import { motion } from 'framer-motion'
import { sectionVariants } from '../utils/animations'

function PageTitle({ title, subtitle }) {
  return (
    <div className="relative w-full">
      <div className="header-side-lines" aria-hidden="true" />
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.5 }}
        variants={sectionVariants}
        className="relative flex min-h-[88px] w-full items-center px-6 py-6 sm:min-h-[74px]"
      >
        <div className="relative z-10 min-w-0">
          <h1 className="text-2xl font-bold leading-tight text-p-text sm:text-3xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-2 text-sm leading-snug text-p-muted">{subtitle}</p>
          )}
        </div>
      </motion.div>
    </div>
  )
}

export default PageTitle
