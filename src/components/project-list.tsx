import { LinkIcon, Star } from 'lucide-react'
import type { ProjectProps } from '@/types'
import { GitHubIcon } from './icons/github'
import { Tags } from './section'
import { Button } from './ui/button'

type GitHubProject = ProjectProps & { stars?: number | null; language?: string | null }

export function ProjectList({ projects }: { projects: ProjectProps[] }) {
  return (
    <ul className="grid gap-2 md:grid-cols-2">
        {(projects as GitHubProject[]).map((project, index) => {
          const href = project.link.preview || project.link.github
          const { stars, language } = project

          return (
            <li
              key={`${project.title}-${project.link.github ?? index}`}
              className="flex min-w-0 flex-col gap-5 rounded-2xl bg-card p-5 transition-shadow hover:shadow-e2 sm:p-7"
            >
              <div className="min-w-0 flex-1">
                <h2 className="text-2xl leading-snug font-semibold">
                  {href ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary hover:underline"
                    >
                      {project.title}
                    </a>
                  ) : (
                    project.title
                  )}
                </h2>
                {(language || stars != null) && (
                  <p className="mt-0.5 flex items-center gap-3 text-sm text-muted-foreground">
                    {language}
                    {stars != null && (
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Star aria-hidden className="size-3.5" />
                        {stars.toLocaleString('en')}
                        <span className="sr-only">stars</span>
                      </span>
                    )}
                  </p>
                )}
                <p className="mt-2 max-w-2xl text-pretty text-muted-foreground">
                  {project.description}
                </p>
                <Tags items={project.tags.map((tag) => tag.name)} className="mt-3" />
              </div>

              <div className="mt-auto flex shrink-0 gap-2">
                {project.link.preview && (
                  <Button size="sm" asChild>
                    <a
                      href={project.link.preview}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} demo`}
                    >
                      <LinkIcon />
                      Demo
                    </a>
                  </Button>
                )}
                {project.link.github && (
                  <Button variant="secondary" size="sm" asChild>
                    <a
                      href={project.link.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} code on GitHub`}
                    >
                      <GitHubIcon />
                      Code
                    </a>
                  </Button>
                )}
              </div>
            </li>
          )
        })}
    </ul>
  )
}
