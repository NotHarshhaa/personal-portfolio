import { Bot, RotateCcw, X } from 'lucide-react'
import { IconTile } from '../section'
import { Button } from '../ui/button'
import { Tooltip } from '../ui/tooltip'

interface AgentHeaderProps {
  onReset: () => void
  onClose: () => void
}

export function AgentHeader({ onReset, onClose }: AgentHeaderProps) {
  return (
    <div className="flex shrink-0 items-center gap-3 bg-muted p-3 pl-4">
      <IconTile icon={Bot} />
      <div className="min-w-0 flex-1">
        <h2 className="truncate font-semibold">Harshhaa&apos;s agent</h2>
        <p className="truncate text-sm text-muted-foreground">Ask about my work and skills</p>
      </div>
      <div className="flex shrink-0">
        <Tooltip label="New chat">
          <Button
            variant="ghost"
            size="icon-round"
            onClick={onReset}
            aria-label="Start a new chat"
          >
            <RotateCcw />
          </Button>
        </Tooltip>
        <Button variant="ghost" size="icon-round" onClick={onClose} aria-label="Close agent">
          <X />
        </Button>
      </div>
    </div>
  )
}
