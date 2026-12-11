import PageLayout from '../components/PageLayout'
import AboutSection from './About'
import StackSection from './Skills'
import EducationSection from './Education'
import WorkSection from './Work'
import ProjectsSection from './Projects'
import BlogSection from './Blog'

function Home() {
  return (
    <PageLayout showProfile>
      <AboutSection />
      <StackSection />
      <EducationSection />
      <WorkSection />
      <ProjectsSection />
      <BlogSection />
    </PageLayout>
  )
}

export default Home
