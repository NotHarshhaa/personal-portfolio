'use client'

import { useState, useMemo, useEffect } from 'react'
import { cn } from '@/lib/utils'
import { pillClass, pillRowClass } from './section'
import { SearchField } from './skills-categorized'
import { Button } from './ui/button'
import type { ProjectProps } from '@/types'

interface ProjectSearchProps {
  projects: ProjectProps[]
  onFilterChange: (filteredProjects: ProjectProps[]) => void
}

export function ProjectSearch({
  projects,
  onFilterChange
}: ProjectSearchProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedTags, setSelectedTags] = useState<Set<string>>(new Set())

  const allTags = useMemo(() => {
    const tagsSet = new Set<string>()
    projects.forEach((project) => {
      project.tags.forEach((tag) => tagsSet.add(tag.name))
    })
    return Array.from(tagsSet).sort()
  }, [projects])

  const filteredProjects = useMemo(() => {
    let filtered = projects

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (project) =>
          project.title.toLowerCase().includes(query) ||
          project.description.toLowerCase().includes(query) ||
          project.tags.some((tag) => tag.name.toLowerCase().includes(query))
      )
    }

    if (selectedTags.size > 0) {
      filtered = filtered.filter((project) =>
        project.tags.some((tag) => selectedTags.has(tag.name))
      )
    }

    return filtered
  }, [projects, searchQuery, selectedTags])

  useEffect(() => {
    onFilterChange(filteredProjects)
  }, [filteredProjects, onFilterChange])

  const toggleTag = (tagName: string) => {
    setSelectedTags((prev) => {
      const next = new Set(prev)
      if (next.has(tagName)) next.delete(tagName)
      else next.add(tagName)
      return next
    })
  }

  const clearFilters = () => {
    setSearchQuery('')
    setSelectedTags(new Set())
  }

  const hasActiveFilters = searchQuery.trim() !== '' || selectedTags.size > 0

  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <SearchField
          id="project-search"
          label="Search projects"
          placeholder="Search projects"
          value={searchQuery}
          onChange={setSearchQuery}
        />
        <p role="status" className="text-sm text-muted-foreground">
          {hasActiveFilters && `${filteredProjects.length} of ${projects.length} projects`}
        </p>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            Clear filters
          </Button>
        )}
      </div>

      <div role="group" aria-label="Technologies" className={cn('mt-3', pillRowClass)}>
        {allTags.map((tagName) => (
          <button
            key={tagName}
            type="button"
            aria-pressed={selectedTags.has(tagName)}
            onClick={() => toggleTag(tagName)}
            className={pillClass(selectedTags.has(tagName))}
          >
            {tagName}
          </button>
        ))}
      </div>
    </div>
  )
}
