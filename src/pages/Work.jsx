import { motion } from 'framer-motion'
import Section from '../components/Section'
import WorkExperienceCard from '../components/WorkExperienceCard'
import { experiences } from '../data/experience'
import { sectionVariants } from '../utils/animations'

function WorkSection() {
  return (
    <Section id="work" title="Work" subtitle="Experience">
      <div className="px-6 pb-16">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionVariants}
          className="mt-8 space-y-4"
        >
          {experiences.map((experience) => (
            <WorkExperienceCard key={experience.id} experience={experience} />
          ))}
        </motion.div>
      </div>
    </Section>
  )
}

export default WorkSection
