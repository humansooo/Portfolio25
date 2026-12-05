import ContactSection from '@/components/contact-section'
import EducationSection from '@/components/education-section'
import ExperienceSection from '@/components/experience-section'
import Hero from '@/components/hero'
import { IntroProvider } from '@/components/intro-context'
import Preloader from '@/components/preloader'
import ProjectsSection from '@/components/projects-section'
import SiteHeader from '@/components/site-header'
import SkillsSection from '@/components/skills-section'
import Statement from '@/components/statement'

export default function Home() {
  return (
    <IntroProvider>
      <Preloader />
      <SiteHeader />
      <main className="bg-background relative z-10">
        <Hero />
        <Statement />
        <div className="space-y-[18vh] pb-[22vh]">
          <ExperienceSection />
          <ProjectsSection />
          <SkillsSection />
          <EducationSection />
        </div>
      </main>
      <ContactSection />
    </IntroProvider>
  )
}
