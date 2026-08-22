import { motion } from 'framer-motion'
import Section from '../components/Section'
import { skillGroups } from '../data/skills'
import { itemVariants, listVariants, sectionVariants } from '../utils/animations'

function StackSection() {
  return (
    <Section id="stack" title="Stack" subtitle="Technologies I work with">
      <div className="px-6 pb-16">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionVariants}
          className="mt-8 space-y-8"
        >
          <p className="text-sm leading-6 text-p-muted">
            These are the technologies I&apos;ve learned and worked with. This list is constantly
            evolving as I continue to learn and grow as a developer.
          </p>

          <div className="divide-y divide-p-border border-y border-p-border">
            {skillGroups.map((group, index) => (
              <div
                key={group.label}
                className="flex flex-col gap-4 py-6 sm:flex-row sm:items-start sm:gap-10"
              >
                <div className="flex shrink-0 items-baseline gap-2 text-sm sm:w-40">
                  <span className="text-p-muted">{String(index + 1).padStart(2, '0')}</span>
                  <span className="text-p-text">{group.label}</span>
                </div>

                <motion.div
                  variants={listVariants}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.3 }}
                  className="flex flex-wrap gap-2"
                >
                  {group.items.map((item) => (
                    <motion.div
                      key={item.name}
                      variants={itemVariants}
                      className="inline-flex items-center gap-2 rounded-md border border-p-border bg-p-bg-elevated px-2.5 py-1.5"
                    >
                      <img
                        src={item.src}
                        alt=""
                        className="mono-icon h-4 w-4 shrink-0 object-contain"
                      />
                      <span className="text-xs text-p-text">{item.name}</span>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  )
}

export default StackSection
