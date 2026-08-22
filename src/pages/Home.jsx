import PageLayout from '../components/PageLayout'
import AboutSection from './About'
import StackSection from './Skills'
import WorkSection from './Work'
import TestimonialsSection from './Testimonials'
import ProjectsSection from './Projects'
import BlogSection from './Blog'
import Footer from '../components/Footer'

function Home() {
  return (
    <PageLayout showProfile>
      <AboutSection />
      <StackSection />
      <WorkSection />
      <TestimonialsSection />
      <ProjectsSection />
      <BlogSection />
      <div className="mt-20 sm:mt-[40rem]" data-footer-start>
        <Footer />
      </div>
    </PageLayout>
  )
}

export default Home
