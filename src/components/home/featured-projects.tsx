'use client'

import { useState } from 'react'
import { ArrowUpRight, Bot, Cloud, Cpu, DatabaseZap, Workflow, type LucideIcon } from 'lucide-react'
import { Section, SectionLink, pillClass, pillRowClass } from '@/components/section'
import { data } from '@/constants'

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  'GenAI, Agents & MCP': Bot,
  'RAG & LLMOps': DatabaseZap,
  'AI DevOps & AIOps': Workflow,
  'ML & MLOps': Cpu,
  'Cloud & DevOps Learning': Cloud
}

/** One category at a time, four projects each. */
export function FeaturedProjects() {
  const [active, setActive] = useState(0)
  const groups = data.featuredProjects
  const group = groups[active]!
  const GroupIcon = CATEGORY_ICONS[group.category] ?? Bot

  return (
    <Section
      id="featured-projects"
      title="Featured projects"
      action={<SectionLink href="/projects">All projects</SectionLink>}
    >
      <div role="group" aria-label="Project categories" className={pillRowClass}>
        {groups.map((item, index) => (
          <button
            key={item.category}
            type="button"
            aria-pressed={active === index}
            onClick={() => setActive(index)}
            className={pillClass(active === index)}
          >
            {item.category}
            <span className="tabular-nums opacity-70">{item.items.length}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {group.category} projects
      </p>

      <ul className="tone-cycle mt-4 grid gap-2 sm:grid-cols-2">
        {group.items.map((project) => (
          <li key={project.title} className="group overflow-hidden">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="state-layer flex h-full items-start gap-4 p-5 sm:gap-6 sm:p-7"
            >
              <span
                aria-hidden
                className="shape-cookie flex size-14 shrink-0 items-center justify-center bg-primary text-primary-foreground transition-transform duration-500 group-hover:rotate-30 sm:size-18"
              >
                <GroupIcon className="size-6 transition-transform duration-500 group-hover:-rotate-30 sm:size-8" />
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
    </Section>
  )
}
