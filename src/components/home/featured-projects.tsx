'use client'

import { ArrowUpRight, Bot, Cloud, Cpu, DatabaseZap, Workflow, type LucideIcon } from 'lucide-react'
import { Section, SectionLink } from '@/components/section'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { data } from '@/constants'

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  'GenAI, Agents & MCP': Bot,
  'RAG & LLMOps': DatabaseZap,
  'AI DevOps & AIOps': Workflow,
  'ML & MLOps': Cpu,
  'Cloud & DevOps Learning': Cloud
}

/** One tab per category, four projects each. */
export function FeaturedProjects() {
  const groups = data.featuredProjects

  return (
    <Section
      id="featured-projects"
      title="Featured projects"
      action={<SectionLink href="/projects">All projects</SectionLink>}
    >
      <Tabs defaultValue={groups[0]!.category}>
        <TabsList aria-label="Project categories">
          {groups.map((group) => {
            const Icon = CATEGORY_ICONS[group.category] ?? Bot
            return (
              <TabsTrigger key={group.category} value={group.category}>
                <Icon aria-hidden className="size-5" />
                {group.category}
              </TabsTrigger>
            )
          })}
        </TabsList>

        {groups.map((group) => {
          const GroupIcon = CATEGORY_ICONS[group.category] ?? Bot
          return (
            <TabsContent
              key={group.category}
              value={group.category}
              className="mt-4 animate-in duration-400 fade-in-0 slide-in-from-bottom-2"
            >
              <ul className="tone-cycle grid gap-2 sm:grid-cols-2">
                {group.items.map((project) => (
                  <li
                    key={project.title}
                    className="group overflow-hidden transition-shadow hover:shadow-e2"
                  >
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="state-layer flex h-full items-start gap-4 rounded-2xl p-5 focus-visible:-outline-offset-4 sm:gap-6 sm:p-7"
                    >
                      <span
                        aria-hidden
                        className="morph grid size-14 shrink-0 place-items-center bg-primary text-primary-foreground group-hover:[--shape:var(--shape-clover)] sm:size-20"
                      >
                        <GroupIcon className="size-6 sm:size-8" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-heading text-2xl leading-tight font-semibold">
                          {project.title}
                        </span>
                        <span className="mt-2 block text-lg text-muted-foreground">
                          {project.description}
                        </span>
                      </span>
                      <ArrowUpRight
                        aria-hidden
                        className="mt-1 size-6 shrink-0 text-muted-foreground"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </TabsContent>
          )
        })}
      </Tabs>
    </Section>
  )
}
