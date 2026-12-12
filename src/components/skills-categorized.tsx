'use client'

import { useMemo, useState } from 'react'
import { Search, X } from 'lucide-react'
import { CATEGORIZED_SKILLS } from '@/data/skills'
import { cn } from '@/lib/utils'
import { Card, Section, pillClass, pillRowClass } from './section'
import { Button } from './ui/button'
import { Input } from './ui/input'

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

      <Card className="mt-3">
        {groups.length === 0 ? (
          <div className="p-10 text-center">
            <p className="font-medium">No matching skills</p>
            <p className="mt-1 text-muted-foreground">Try another word or reset the filters.</p>
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {groups.map((group) => (
              <li
                key={group.category}
                className="grid gap-x-6 gap-y-3 p-5 sm:grid-cols-[13rem_minmax(0,1fr)] sm:px-6"
              >
                <h3 className="font-sans font-medium tracking-normal sm:pt-0.5">
                  {group.category}
                </h3>
                <ul className="flex flex-wrap content-start gap-1.5">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className={cn(
                        'rounded-lg px-2.5 py-1 text-sm',
                        term ? 'bg-primary/10 text-primary' : 'bg-muted'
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
      </Card>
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
    <div className="relative w-full sm:max-w-sm">
      <Search
        aria-hidden
        className="absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
      />
      <Input
        id={id}
        type="text"
        aria-label={label}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="px-10"
      />
      {value && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => onChange('')}
          className="absolute top-0 right-0 flex size-11 items-center justify-center text-muted-foreground hover:text-foreground"
        >
          <X className="size-4" />
        </button>
      )}
    </div>
  )
}
