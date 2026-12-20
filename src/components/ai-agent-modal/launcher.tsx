'use client'

import { useEffect, useState, type RefObject } from 'react'
import { Bot } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '../ui/button'

interface AgentLauncherProps {
  launcherRef: RefObject<HTMLButtonElement | null>
  onOpen: () => void
}

/**
 * Floating button shown while the chat is closed. It shrinks to its icon while the visitor
 * scrolls down, so it covers less of the page, and opens up again on the way back. Phones
 * always get the icon alone.
 */
export function AgentLauncher({ launcherRef, onOpen }: AgentLauncherProps) {
  const [compact, setCompact] = useState(false)

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      if (Math.abs(y - last) < 8) return
      setCompact(y > last && y > 200)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <Button
      ref={launcherRef}
      variant="tertiary"
      onClick={onOpen}
      aria-haspopup="dialog"
      aria-label="Ask my agent"
      className="group fixed right-4 bottom-[calc(5.5rem+env(safe-area-inset-bottom,0px))] z-40 h-14 gap-0 rounded-xl px-4 text-base sm:right-6 lg:bottom-6"
    >
      <Bot className="size-6" />
      <span
        className={cn(
          'grid max-sm:hidden transition-[grid-template-columns] duration-300 group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr]',
          compact ? 'grid-cols-[0fr]' : 'grid-cols-[1fr]'
        )}
      >
        <span className="overflow-hidden whitespace-nowrap">
          <span className="pl-2.5">Ask my agent</span>
        </span>
      </span>
    </Button>
  )
}
