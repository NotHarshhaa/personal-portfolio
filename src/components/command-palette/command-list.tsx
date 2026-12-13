'use client'

import React, { useRef, useEffect } from 'react'
import { cn } from '@/lib/utils'
import type { CommandItem } from './types'

interface CommandListProps {
  query: string
  filteredCommands: CommandItem[]
  selectedIndex: number
  setSelectedIndex: (index: number) => void
}

export function CommandList({
  query,
  filteredCommands,
  selectedIndex,
  setSelectedIndex
}: CommandListProps) {
  const listRef = useRef<HTMLDivElement>(null)

  // Keep the keyboard-selected item visible when navigating long lists
  useEffect(() => {
    listRef.current
      ?.querySelector('[data-selected="true"]')
      ?.scrollIntoView({ block: 'nearest' })
  }, [selectedIndex, filteredCommands])

  return (
    <div
      ref={listRef}
      className="min-h-0 flex-1 overflow-y-auto p-2"
    >
      {filteredCommands.length === 0 ? (
        <div className="space-y-1 p-8 text-center">
          <p className="font-medium">Nothing found for &quot;{query}&quot;</p>
          <p className="text-sm text-muted-foreground">
            Press Enter to run it as a command, or try <code className="text-foreground">help</code>.
          </p>
        </div>
      ) : (
        filteredCommands.map((item, index) => {
          const Icon = item.icon
          const isSelected = index === selectedIndex

          return (
            <button
              key={item.id}
              type="button"
              data-selected={isSelected}
              onClick={item.action}
              onMouseEnter={() => setSelectedIndex(index)}
              className={cn(
                'flex w-full items-center gap-3 rounded-2xl px-4 py-2.5 text-left',
                isSelected && 'bg-tonal text-tonal-foreground'
              )}
            >
              <Icon
                className={cn(
                  'size-5 shrink-0',
                  isSelected ? 'text-primary' : 'text-muted-foreground'
                )}
              />
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium">{item.title}</span>
                <span className="block truncate text-sm text-muted-foreground">
                  {item.description}
                </span>
              </span>
              {item.shortcut && (
                <kbd className="shrink-0 rounded-lg bg-card px-2 py-0.5 text-sm text-muted-foreground max-sm:hidden">
                  {item.shortcut}
                </kbd>
              )}
            </button>
          )
        })
      )}
    </div>
  )
}
