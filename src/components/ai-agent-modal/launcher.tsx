import type { RefObject } from 'react'
import { Bot } from 'lucide-react'
import { Button } from '../ui/button'

interface AgentLauncherProps {
  launcherRef: RefObject<HTMLButtonElement | null>
  onOpen: () => void
}

/** Floating button shown while the chat is closed. */
export function AgentLauncher({ launcherRef, onOpen }: AgentLauncherProps) {
  return (
    <Button
      ref={launcherRef}
      onClick={onOpen}
      aria-haspopup="dialog"
      className="fixed right-4 bottom-4 z-40 h-12 rounded-full px-5 shadow-lg sm:right-6 sm:bottom-6"
    >
      <Bot className="size-5" />
      Ask my agent
    </Button>
  )
}
