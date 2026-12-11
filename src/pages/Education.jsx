import { motion } from 'framer-motion'
import Section from '../components/Section'
import EducationCard from '../components/EducationCard'
import { education } from '../data/education'
import { sectionVariants } from '../utils/animations'

function EducationSection() {
  return (
    <Section id="education" title="Education" subtitle="Studies">
      <div className="px-6 pb-16">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionVariants}
          className="mt-8 space-y-4"
        >
          {education.map((entry) => (
            <EducationCard key={entry.id} entry={entry} />
          ))}
        </motion.div>
      </div>
    </Section>
  )
}

export default EducationSection
