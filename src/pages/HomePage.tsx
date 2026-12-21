import { useMounted } from '@/hooks/useMounted'
import { usePrefs } from '@/features/preferences/store'
import { Hero } from '@/sections/Hero'
import { Overview } from '@/sections/Overview'
import { About } from '@/sections/About'
import { Experience } from '@/sections/Experience'
import { Expertise } from '@/sections/Expertise'
import { Projects } from '@/sections/Projects'
import { GitHub } from '@/sections/GitHub'
import { Education } from '@/sections/Education'
import { Workflow } from '@/sections/Workflow'
import { Contact } from '@/sections/Contact'
import { RecruiterView } from '@/components/resume/RecruiterView'

export default function HomePage() {
  const mounted = useMounted()
  const mode = usePrefs((s) => s.mode)
  if (mounted && mode === 'recruiter') return <RecruiterView />
  return (
    <>
      <Hero />
      <Overview />
      <About />
      <Experience />
      <Expertise />
      <Projects />
      <Workflow />
      <GitHub />
      <Education />
      <Contact />
    </>
  )
}
