'use client'

import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Section, SectionLink, pillClass, pillRowClass } from '@/components/section'
import { data } from '@/constants'

/** One category at a time, four projects each. */
export function FeaturedProjects() {
  const [active, setActive] = useState(0)
  const groups = data.featuredProjects
  const group = groups[active]!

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

      <ul className="mt-3 grid gap-4 sm:grid-cols-2">
        {group.items.map((project) => (
          <li key={project.title}>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary"
            >
              <span className="min-w-0 flex-1">
                <span className="block font-heading text-lg font-semibold">{project.title}</span>
                <span className="mt-1 block text-muted-foreground">{project.description}</span>
              </span>
              <ArrowUpRight
                aria-hidden
                className="mt-1 size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
              />
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}
