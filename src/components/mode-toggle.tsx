'use client'

import { useSyncExternalStore } from 'react'
import { Monitor, Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { cn } from '@/lib/utils'

const OPTIONS = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'system', label: 'System', icon: Monitor },
  { value: 'dark', label: 'Dark', icon: Moon }
] as const

const subscribe = () => () => {}

export function ModeToggle() {
  const { theme, setTheme } = useTheme()
  // The stored theme is only known in the browser.
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  )

  return (
    <div
      role="group"
      aria-label="Theme"
      className="inline-flex gap-0.5 overflow-hidden rounded-full"
    >
      {OPTIONS.map(({ value, label, icon: Icon }) => {
        const active = mounted && theme === value
        return (
          <button
            key={value}
            type="button"
            data-ripple
            onClick={() => setTheme(value)}
            aria-label={`${label} theme`}
            aria-pressed={active}
            title={label}
            className={cn(
              'flex h-11 w-14 items-center justify-center transition-[background-color,color,border-radius] duration-200 focus-visible:-outline-offset-4',
              active
                ? 'rounded-[1.375rem] bg-primary text-primary-foreground'
                : 'rounded-md bg-tonal text-tonal-foreground hover:bg-tonal/70'
            )}
          >
            <Icon className="size-5" />
          </button>
        )
      })}
    </div>
  )
}
