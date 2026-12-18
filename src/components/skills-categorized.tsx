'use client'

import { useMemo, useState } from 'react'
import {
  Activity,
  Bot,
  Boxes,
  BrainCircuit,
  Code,
  DatabaseZap,
  Search,
  Server,
  ShieldCheck,
  Wrench,
  X,
  type LucideIcon
} from 'lucide-react'
import { CATEGORIZED_SKILLS } from '@/data/skills'
import { cn } from '@/lib/utils'
import { IconTile, Section, pillClass, pillRowClass } from './section'
import { Button } from './ui/button'

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  'GenAI, Agents & MCP': Bot,
  'RAG & Retrieval': DatabaseZap,
  'LLMOps & AI Safety': ShieldCheck,
  'Machine Learning & MLOps': BrainCircuit,
  'Cloud & Kubernetes': Boxes,
  'CI/CD & Infrastructure as Code': Wrench,
  'Observability & Reliability': Activity,
  'Languages & Backend': Code,
  'Mainframe DevOps': Server
}

const totalSkills = CATEGORIZED_SKILLS.reduce((sum, group) => sum + group.items.length, 0)

export function SkillsCategorized() {
  const [category, setCategory] = useState('all')
  const [query, setQuery] = useState('')
  const term = query.trim().toLowerCase()

  const groups = useMemo(
    () =>
      CATEGORIZED_SKILLS.filter((group) => category === 'all' || group.category === category)
        .map((group) => ({
          ...group,
          items: group.items.filter((item) => item.toLowerCase().includes(term))
        }))
        .filter((group) => group.items.length > 0),
    [category, term]
  )
  const matches = groups.reduce((sum, group) => sum + group.items.length, 0)
  const isFiltered = category !== 'all' || term !== ''

  const reset = () => {
    setCategory('all')
    setQuery('')
  }

  return (
    <Section
      id="skills"
      title="Technical skills"
      description={`${totalSkills} skills in ${CATEGORIZED_SKILLS.length} categories.`}
    >
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <SearchField
          id="skill-search"
          label="Search skills"
          placeholder="Search skills, e.g. MCP or LangGraph"
          value={query}
          onChange={setQuery}
        />
        <p role="status" className="text-sm text-muted-foreground">
          {isFiltered && `${matches} ${matches === 1 ? 'match' : 'matches'}`}
        </p>
        {isFiltered && (
          <Button variant="ghost" size="sm" onClick={reset}>
            Reset filters
          </Button>
        )}
      </div>

      <div role="group" aria-label="Skill categories" className={cn('mt-3', pillRowClass)}>
        <button
          type="button"
          aria-pressed={category === 'all'}
          onClick={() => setCategory('all')}
          className={pillClass(category === 'all')}
        >
          All
        </button>
        {CATEGORIZED_SKILLS.map((group) => {
          const selected = category === group.category
          return (
            <button
              key={group.category}
              type="button"
              aria-pressed={selected}
              onClick={() => setCategory(selected ? 'all' : group.category)}
              className={pillClass(selected)}
            >
              {group.category}
            </button>
          )
        })}
      </div>

      <div className="mt-4">
        {groups.length === 0 ? (
          <div className="rounded-2xl bg-card p-10 text-center">
            <p className="font-medium">No matching skills</p>
            <p className="mt-1 text-muted-foreground">Try another word or reset the filters.</p>
          </div>
        ) : (
          <ul className={cn('grid gap-2', groups.length > 1 && 'md:grid-cols-2 xl:grid-cols-3')}>
            {groups.map((group) => (
              <li
                key={group.category}
                className="rounded-2xl bg-card p-5 sm:p-6"
              >
                <div className="mb-4 flex items-center gap-3">
                  <IconTile icon={CATEGORY_ICONS[group.category] ?? Code} />
                  <h3 className="min-w-0 flex-1 text-lg leading-snug font-semibold">
                    {group.category}
                  </h3>
                  <span aria-hidden className="text-sm text-muted-foreground tabular-nums">
                    {group.items.length}
                  </span>
                </div>
                <ul className="flex flex-wrap content-start gap-1.5">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className={cn(
                        'rounded-lg px-2.5 py-1 text-sm',
                        term ? 'bg-tonal text-tonal-foreground' : 'bg-muted'
                      )}
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Section>
  )
}

export function SearchField({
  id,
  label,
  placeholder,
  value,
  onChange
}: {
  id: string
  label: string
  placeholder: string
  value: string
  onChange: (value: string) => void
}) {
  return (
    <div className="search-bar sm:max-w-md">
      <span aria-hidden>
        <Search />
      </span>
      <input
        id={id}
        type="text"
        aria-label={label}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      {value && (
        <button type="button" aria-label="Clear search" onClick={() => onChange('')}>
          <X className="size-5" />
        </button>
      )}
    </div>
  )
}
