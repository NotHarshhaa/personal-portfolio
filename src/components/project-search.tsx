'use client'

import { useState, useMemo, useEffect } from 'react'
import { ArrowDownWideNarrow, Check } from 'lucide-react'
import { DropdownMenu } from 'radix-ui'
import { cn } from '@/lib/utils'
import { SearchField } from './skills-categorized'
import { Button } from './ui/button'
import { ChipRow, FilterChip } from './ui/chip'
import { menuClass, menuItemClass } from './ui/menu'
import type { ProjectProps } from '@/types'

const SORTS = [
  { value: 'default', label: 'Default order' },
  { value: 'stars', label: 'Most stars' },
  { value: 'name', label: 'Name' }
] as const
type Sort = (typeof SORTS)[number]['value']

/** Only projects read from the GitHub API carry a star count. */
const starsOf = (project: ProjectProps) =>
  (project as ProjectProps & { stars?: number | null }).stars ?? -1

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

  const [sort, setSort] = useState<Sort>('default')
  const [githubOnly, setGithubOnly] = useState(false)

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

    if (githubOnly) filtered = filtered.filter((project) => 'stars' in project)

    if (sort === 'stars') return [...filtered].sort((a, b) => starsOf(b) - starsOf(a))
    if (sort === 'name') return [...filtered].sort((a, b) => a.title.localeCompare(b.title))
    return filtered
  }, [projects, searchQuery, selectedTags, sort, githubOnly])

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
    setGithubOnly(false)
  }

  const hasActiveFilters = searchQuery.trim() !== '' || selectedTags.size > 0 || githubOnly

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
        <DropdownMenu.Root modal={false}>
          <DropdownMenu.Trigger asChild>
            <Button variant="secondary" className="h-14 px-5">
              <ArrowDownWideNarrow className="size-5" />
              <span className="sr-only">Sort:</span>
              {SORTS.find((option) => option.value === sort)?.label}
            </Button>
          </DropdownMenu.Trigger>
          <DropdownMenu.Portal>
            <DropdownMenu.Content align="start" sideOffset={6} className={cn(menuClass, 'w-64')}>
              <DropdownMenu.Label className="px-3 pt-2 pb-1 text-label-lg text-muted-foreground">
                Sort by
              </DropdownMenu.Label>
              <DropdownMenu.RadioGroup
                value={sort}
                onValueChange={(value) => setSort(value as Sort)}
                className="space-y-0.5"
              >
                {SORTS.map((option) => (
                  <DropdownMenu.RadioItem
                    key={option.value}
                    value={option.value}
                    className={menuItemClass}
                  >
                    <span className="grid size-5 place-items-center rounded-full border-2 border-current">
                      <DropdownMenu.ItemIndicator className="size-2.5 rounded-full bg-current" />
                    </span>
                    {option.label}
                  </DropdownMenu.RadioItem>
                ))}
              </DropdownMenu.RadioGroup>
              <DropdownMenu.Separator className="mx-3 my-1.5 h-px bg-border" />
              <DropdownMenu.CheckboxItem
                checked={githubOnly}
                onCheckedChange={setGithubOnly}
                className={menuItemClass}
              >
                <span
                  className={cn(
                    'grid size-5 place-items-center rounded-xs border-2',
                    githubOnly ? 'border-primary bg-primary text-primary-foreground' : 'border-current'
                  )}
                >
                  <DropdownMenu.ItemIndicator>
                    <Check strokeWidth={3} className="size-4" />
                  </DropdownMenu.ItemIndicator>
                </span>
                Live from GitHub only
              </DropdownMenu.CheckboxItem>
            </DropdownMenu.Content>
          </DropdownMenu.Portal>
        </DropdownMenu.Root>
        <p role="status" className="text-sm text-muted-foreground">
          {hasActiveFilters && `${filteredProjects.length} of ${projects.length} projects`}
        </p>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            Clear filters
          </Button>
        )}
      </div>

      <ChipRow label="Technologies" className="mt-2">
        {allTags.map((tagName) => (
          <FilterChip
            key={tagName}
            selected={selectedTags.has(tagName)}
            onClick={() => toggleTag(tagName)}
          >
            {tagName}
          </FilterChip>
        ))}
      </ChipRow>
    </div>
  )
}
