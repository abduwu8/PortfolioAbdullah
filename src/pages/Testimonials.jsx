import Section from '../components/Section'
import TestimonialList from '../components/TestimonialList'
import { testimonials } from '../data/testimonials'

function TestimonialsSection() {
  return (
    <Section id="testimonials" title="Testimonials" subtitle="What people say">
      <div className="overflow-x-clip pb-16">
        <p className="mt-8 px-6 text-sm leading-7 text-p-muted">
          See what people I&apos;ve worked with are saying about my work and projects.
        </p>

        <div className="relative mt-12 border-y border-p-line sm:left-1/2 sm:w-screen sm:-translate-x-1/2">
          <TestimonialList items={testimonials} />
        </div>
      </div>
    </Section>
  )
}

export default TestimonialsSection
