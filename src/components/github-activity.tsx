'use client'

import { memo, useCallback, useEffect, useMemo, useState } from 'react'
import { format } from 'date-fns'
import { animate, useReducedMotion } from 'framer-motion'
import {
  ContributionGraph,
  ContributionGraphBlock,
  ContributionGraphCalendar,
  ContributionGraphFooter,
  ContributionGraphLegend,
  ContributionGraphTotalCount,
  type Activity,
} from '@/components/ui/contribution-graph'
import { Card, Section, SectionLink } from './section'
import { LoadingIndicator, WavyProgress } from '@/components/ui/progress'
import { cn } from '@/lib/utils'

const GITHUB_USERNAME = 'NotHarshhaa'
const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`
const CONTRIBUTIONS_API = 'https://github-contributions-api.jogruber.de'

function computeStats(activities: Activity[]) {
  const sorted = [...activities].sort((a, b) => a.date.localeCompare(b.date))
  const total = sorted.reduce((sum, activity) => sum + activity.count, 0)
  const activeDays = sorted.filter(activity => activity.count > 0).length
  const bestDay = sorted.reduce(
    (best, activity) => (activity.count > best.count ? activity : best),
    { date: '', count: 0, level: 0 }
  )

  let currentStreak = 0
  const todayKey = format(new Date(), 'yyyy-MM-dd')
  let end = sorted.length - 1
  while (end >= 0 && sorted[end]!.date > todayKey) end--
  // If today has 0 commits so far, keep the active streak ending yesterday alive
  if (end >= 0 && sorted[end]!.date === todayKey && sorted[end]!.count === 0) {
    end--
  }
  const currentStreakDates: string[] = []
  for (let i = end; i >= 0; i--) {
    if ((sorted[i]?.count ?? 0) > 0) {
      currentStreak++
      currentStreakDates.push(sorted[i]!.date)
    } else {
      break
    }
  }

  let bestStreak = 0
  let running = 0
  for (const activity of sorted) {
    if (activity.count > 0) {
      running++
      bestStreak = Math.max(bestStreak, running)
    } else {
      running = 0
    }
  }

  const streakDatesSet = new Set(currentStreakDates)

  const levelCounts: Record<number, number> = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0 }
  for (const a of sorted) {
    levelCounts[a.level] = (levelCounts[a.level] ?? 0) + 1
  }

  const elapsedDays = sorted.filter(activity => activity.date <= todayKey).length
  const activeShare = elapsedDays > 0 ? activeDays / elapsedDays : 0

  const year = sorted[0]?.date
    ? sorted[0].date.slice(0, 4)
    : String(new Date().getFullYear())

  return {
    total,
    activeDays,
    activeShare,
    bestDay,
    currentStreak,
    bestStreak,
    streakDatesSet,
    levelCounts,
    year,
  }
}

const AnimatedStatNumber = memo(function AnimatedStatNumber({
  value,
}: {
  value: number
}) {
  const reduceMotion = useReducedMotion()
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (value === 0 || reduceMotion) {
      setDisplayValue(value)
      return
    }
    const controls = animate(0, value, {
      duration: 0.9,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: latest => setDisplayValue(Math.round(latest)),
    })
    return () => controls.stop()
  }, [value, reduceMotion])

  return (
    <span className="tabular-nums">{displayValue.toLocaleString('en')}</span>
  )
})

type HighlightType = 'contributions' | 'active' | 'streak' | 'peak'

/** Hovering or focusing a number highlights the matching days in the graph. */
const StatCell = memo(function StatCell({
  label,
  numericValue,
  isActive,
  highlightKey,
  onHighlightChange,
}: {
  label: string
  numericValue: number
  isActive: boolean
  highlightKey: HighlightType
  onHighlightChange: (key: HighlightType | null) => void
}) {
  return (
    <div
      tabIndex={0}
      onMouseEnter={() => onHighlightChange(highlightKey)}
      onMouseLeave={() => onHighlightChange(null)}
      onFocus={() => onHighlightChange(highlightKey)}
      onBlur={() => onHighlightChange(null)}
      className={cn(
        'flex flex-col border-r border-b border-border p-5 transition-colors focus-visible:-outline-offset-2',
        isActive && 'bg-muted'
      )}
    >
      <span className="font-heading text-2xl font-semibold text-primary sm:text-3xl">
        <AnimatedStatNumber value={numericValue} />
      </span>
      <span className="mt-1 text-sm text-muted-foreground">{label}</span>
    </div>
  )
})

function parseDateClean(dateStr: string) {
  const parts = dateStr.split('-')
  const y = Number(parts[0])
  const m = Number(parts[1])
  const d = Number(parts[2])
  return new Date(y, (m || 1) - 1, d || 1)
}

/** One line above the graph that describes whatever is hovered or filtered. */
const GraphSummary = memo(function GraphSummary({
  hoveredActivity,
  activeFilterLevel,
  highlightedType,
  stats,
  onResetFilter,
}: {
  hoveredActivity: Activity | null
  activeFilterLevel: number | null
  highlightedType: HighlightType | null
  stats: GraphStats
  onResetFilter: () => void
}) {
  let text: string
  if (hoveredActivity) {
    const { count, date } = hoveredActivity
    const notes = [
      date === stats.bestDay.date && 'busiest day of the year',
      stats.streakDatesSet.has(date) && 'part of the current streak',
    ].filter(Boolean)
    text = [
      `${count} ${count === 1 ? 'contribution' : 'contributions'} on ${format(parseDateClean(date), 'EEEE, MMM d, yyyy')}`,
      ...notes,
    ].join(', ')
  } else if (activeFilterLevel !== null) {
    text = `Showing ${stats.levelCounts[activeFilterLevel] ?? 0} days at level ${activeFilterLevel}`
  } else if (highlightedType === 'peak' && stats.bestDay.date) {
    text = `Busiest day: ${stats.bestDay.count} contributions on ${format(parseDateClean(stats.bestDay.date), 'd MMM yyyy')}`
  } else if (highlightedType === 'streak') {
    text = `Current streak: ${stats.currentStreak} days in a row. Best this year: ${stats.bestStreak}`
  } else if (highlightedType === 'active') {
    text = `${stats.activeDays} days with at least one contribution`
  } else {
    text = `${stats.total.toLocaleString('en')} contributions in ${stats.year}`
  }

  return (
    <div className="flex min-h-12 flex-wrap items-center gap-x-4 sm:min-h-8">
      <p className="font-medium">{text}</p>
      {activeFilterLevel !== null && !hoveredActivity && (
        <button
          type="button"
          onClick={onResetFilter}
          className="text-sm font-medium text-primary hover:underline"
        >
          Show all days
        </button>
      )}
    </div>
  )
})

type GraphStats = ReturnType<typeof computeStats>

/**
 * Isolated, memoized graph panel. Cell hovers live in the parent's
 * `hoveredActivity` state, but this component's props stay referentially
 * stable, so hovering never re-renders the graph or its 371 cells.
 */
const ContributionGraphPanel = memo(function ContributionGraphPanel({
  activities,
  stats,
  activeFilterLevel,
  onFilterLevelChange,
  highlightedType,
  onActivityHover,
}: {
  activities: Activity[]
  stats: GraphStats
  activeFilterLevel: number | null
  onFilterLevelChange: (level: number | null) => void
  highlightedType: HighlightType | null
  onActivityHover: (activity: Activity | null) => void
}) {
  return (
    <ContributionGraph
      className="w-full max-w-full min-w-0"
      data={activities}
      blockSize={14}
      blockMargin={4}
      blockRadius={3}
      fontSize={13}
      peakDate={stats.bestDay.date || null}
      streakDates={stats.streakDatesSet}
      highlightedType={highlightedType}
      activeFilterLevel={activeFilterLevel}
      onActiveFilterLevelChange={onFilterLevelChange}
      onActivityHover={onActivityHover}
      levelCounts={stats.levelCounts}
    >
      <ContributionGraphCalendar title="GitHub contributions">
        {({ activity, dayIndex, weekIndex }) => (
          <ContributionGraphBlock
            activity={activity}
            dayIndex={dayIndex}
            weekIndex={weekIndex}
          />
        )}
      </ContributionGraphCalendar>
      <ContributionGraphFooter className="justify-end">
        <ContributionGraphLegend />
      </ContributionGraphFooter>
    </ContributionGraph>
  )
})

export function GitHubActivity() {
  const [activities, setActivities] = useState<Activity[] | null>(null)
  const [failed, setFailed] = useState(false)
  const [hoveredActivity, setHoveredActivity] = useState<Activity | null>(null)
  const [activeFilterLevel, setActiveFilterLevel] = useState<number | null>(
    null
  )
  const [highlightedType, setHighlightedType] = useState<HighlightType | null>(
    null
  )

  // Stable callbacks keep the memoized stat cards and graph panel from
  // re-rendering on every hover/scroll event.
  const handleHighlightChange = useCallback(
    (key: HighlightType | null) => setHighlightedType(key),
    []
  )
  const handleResetFilter = useCallback(() => setActiveFilterLevel(null), [])

  useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        const year = new Date().getFullYear()
        const controller = new AbortController()
        const timeout = setTimeout(() => controller.abort(), 10000)

        const res = await fetch(
          `${CONTRIBUTIONS_API}/v4/${GITHUB_USERNAME}?y=${year}`,
          { signal: controller.signal }
        )
        clearTimeout(timeout)

        if (!res.ok)
          throw new Error(`GitHub contributions API error: ${res.status}`)
        const data = await res.json()
        if (!cancelled) setActivities(data.contributions ?? [])
      } catch {
        if (!cancelled) setFailed(true)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  const stats = useMemo(
    () =>
      activities ? computeStats(activities) : null,
    [activities]
  )

  return (
    <Section
      id="github-activity"
      title="GitHub activity"
      action={
        <SectionLink href={GITHUB_PROFILE_URL} external>
          @{GITHUB_USERNAME}
        </SectionLink>
      }
    >
      <Card className="overflow-hidden">
        {stats && activities ? (
          <>
            <div className="-mr-px grid grid-cols-2 lg:grid-cols-4">
              <StatCell
                label="Contributions this year"
                numericValue={stats.total}
                isActive={highlightedType === 'contributions'}
                highlightKey="contributions"
                onHighlightChange={handleHighlightChange}
              />
              <StatCell
                label="Active days"
                numericValue={stats.activeDays}
                isActive={highlightedType === 'active'}
                highlightKey="active"
                onHighlightChange={handleHighlightChange}
              />
              <StatCell
                label={`Day streak (best ${stats.bestStreak})`}
                numericValue={stats.currentStreak}
                isActive={highlightedType === 'streak'}
                highlightKey="streak"
                onHighlightChange={handleHighlightChange}
              />
              <StatCell
                label={
                  stats.bestDay.date
                    ? `Busiest day (${format(parseDateClean(stats.bestDay.date), 'd MMM')})`
                    : 'Busiest day'
                }
                numericValue={stats.bestDay.count}
                isActive={highlightedType === 'peak'}
                highlightKey="peak"
                onHighlightChange={handleHighlightChange}
              />
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-border px-5 py-4 sm:px-6">
              <span className="text-label-lg font-medium">
                Active on {Math.round(stats.activeShare * 100)}% of days so far this year
              </span>
              <WavyProgress
                value={stats.activeShare}
                label="Share of days with a contribution"
                className="min-w-48 flex-1"
              />
            </div>
            <div className="space-y-3 p-5 sm:p-6">
              <GraphSummary
                hoveredActivity={hoveredActivity}
                activeFilterLevel={activeFilterLevel}
                highlightedType={highlightedType}
                stats={stats}
                onResetFilter={handleResetFilter}
              />
              <ContributionGraphPanel
                activities={activities}
                stats={stats}
                activeFilterLevel={activeFilterLevel}
                onFilterLevelChange={setActiveFilterLevel}
                highlightedType={highlightedType}
                onActivityHover={setHoveredActivity}
              />
            </div>
          </>
        ) : failed ? (
          <p className="p-6">
            Couldn&apos;t load GitHub activity right now.{' '}
            <a
              className="font-medium text-primary hover:underline"
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              View the profile on GitHub
            </a>
          </p>
        ) : (
          <p
            role="status"
            className="flex h-80 flex-col items-center justify-center gap-3 text-muted-foreground"
          >
            <LoadingIndicator contained className="size-16" />
            Loading GitHub activity…
          </p>
        )}
      </Card>
    </Section>
  )
}
