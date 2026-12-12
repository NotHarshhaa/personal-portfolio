import { ArchitectureDiagrams } from '@/components/architecture'
import { GitHubActivity } from '@/components/github-activity'
import { Hero } from '@/components/hero'
import { AboutSection } from '@/components/home/about-section'
import { ConnectSection } from '@/components/home/connect-section'
import { FeaturedProjects } from '@/components/home/featured-projects'
import { FocusSection } from '@/components/home/focus-section'
import { LearningHub } from '@/components/home/learning-hub'
import { SkillsCategorized } from '@/components/skills-categorized'

export default function Home() {
  return (
    <div className="flex flex-col gap-14 sm:gap-16">
      <Hero />
      <AboutSection />
      <FeaturedProjects />
      <FocusSection />
      <SkillsCategorized />
      <ArchitectureDiagrams />
      <GitHubActivity />
      <LearningHub />
      <ConnectSection />
    </div>
  )
}
