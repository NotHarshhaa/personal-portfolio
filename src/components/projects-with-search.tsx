'use client'

import { useState, useEffect } from 'react'
import { usePagination } from '@/hook/use-pagination'
import { Button } from './ui/button'
import { ProjectList } from './project-list'
import { ProjectPagination } from './project-pagination'
import { ProjectSearch } from './project-search'
import type { ProjectProps } from '@/types'
import { getAllProjects } from '@/lib/github'
import { Card, PageHeader } from './section'
import { LoadingIndicator } from './ui/progress'

export function ProjectsWithSearch() {
  const [projects, setProjects] = useState<ProjectProps[]>([])
  const [filteredProjects, setFilteredProjects] = useState<ProjectProps[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [githubCount, setGithubCount] = useState(0)
  const [searchResetKey, setSearchResetKey] = useState(0)

  useEffect(() => {
    const loadProjects = async () => {
      try {
        setLoading(true)
        setError(null)
        const allProjects = await getAllProjects()
        setProjects(allProjects)
        setFilteredProjects(allProjects)
        setGithubCount(allProjects.filter((p) => 'stars' in p).length)
      } catch (err) {
        setError('Failed to load projects from GitHub')
        console.error('Error loading projects:', err)
      } finally {
        setLoading(false)
      }
    }

    loadProjects()
  }, [])

  const { currentProjects, page, totalPages, updatePage } = usePagination({
    projects: filteredProjects
  })

  return (
    <>
      <PageHeader title="Selected work and open-source projects">
        {loading || error
          ? 'Projects and repositories from GitHub.'
          : githubCount > 0
            ? `${projects.length} projects, including ${githubCount} live from GitHub.`
            : `${projects.length} projects.`}
      </PageHeader>

      <div className="mt-8">
        {loading ? (
          <div className="grid gap-2 md:grid-cols-2">
            <div role="status" className="flex justify-center py-4 md:col-span-2">
              <LoadingIndicator contained />
              <span className="sr-only">Loading projects…</span>
            </div>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-56 animate-pulse rounded-2xl bg-card" />
            ))}
          </div>
        ) : error ? (
          <Card className="flex min-h-60 flex-col items-center justify-center gap-4 p-6 text-center">
            <p role="alert">{error}</p>
            <Button variant="outline" onClick={() => window.location.reload()}>
              Try again
            </Button>
          </Card>
        ) : (
          <>
            <ProjectSearch
              key={searchResetKey}
              projects={projects}
              onFilterChange={setFilteredProjects}
            />

            <div className="mt-4">
              {currentProjects.length === 0 ? (
                <Card className="flex min-h-48 flex-col items-center justify-center gap-4 p-6 text-center">
                  <p>No projects match your filters.</p>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSearchResetKey((prev) => prev + 1)
                      setFilteredProjects(projects)
                    }}
                  >
                    Clear filters
                  </Button>
                </Card>
              ) : (
                <ProjectList projects={currentProjects} />
              )}
            </div>

            {totalPages > 1 && (
              <div className="mt-6">
                <ProjectPagination
                  page={page}
                  totalPages={totalPages}
                  updatePage={updatePage}
                />
              </div>
            )}
          </>
        )}
      </div>
    </>
  )
}
