import { motion } from 'framer-motion'
import { FiGithub } from 'react-icons/fi'
import Section from '../components/Section'
import { projects } from '../data/projects'
import { itemVariants, listVariants, sectionVariants } from '../utils/animations'

function ProjectsSection() {
  return (
    <Section id="projects" title="Projects" subtitle="Things I've built">
      <div className="px-6 pb-16">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionVariants}
          className="mt-8"
        >
          <motion.div
            variants={listVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-6"
          >
            {projects.map((p, index) => (
              <motion.div
                key={p.title}
                variants={itemVariants}
                className="border-b border-p-border pb-5"
              >
                <div className="flex items-start gap-4">
                  <span className="shrink-0 text-sm font-medium tabular-nums text-p-muted">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="text-lg font-semibold text-p-text">{p.title}</h3>
                      <a
                        href={p.repo}
                        aria-label={`${p.title} GitHub`}
                        title="GitHub"
                        className="shrink-0 text-p-text hover:text-p-text"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FiGithub className="h-5 w-5" />
                      </a>
                    </div>
                    <p className="mt-3 text-sm leading-7 text-p-text">{p.desc}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {p.stack.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-p-surface px-2 py-1 text-xs text-p-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </Section>
  )
}

export default ProjectsSection
