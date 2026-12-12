import type { RefObject } from 'react'
import { Send } from 'lucide-react'
import { Button } from '../ui/button'
import { MAX_INPUT_LENGTH } from './session'

interface ChatInputProps {
  inputRef: RefObject<HTMLTextAreaElement | null>
  value: string
  /** Fired on every keystroke — wire auto-resize in the parent */
  onChange: (value: string) => void
  onSubmit: () => void
  isLoading: boolean
  streamingActive: boolean
}

export function ChatInput({
  inputRef,
  value,
  onChange,
  onSubmit,
  isLoading,
  streamingActive,
}: ChatInputProps) {
  const canSend = Boolean(value.trim()) && !isLoading && !streamingActive

  return (
    <div className="shrink-0 border-t border-border p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))]">
      <form
        onSubmit={e => {
          e.preventDefault()
          onSubmit()
        }}
        className="flex items-end gap-2"
      >
        <textarea
          ref={inputRef}
          rows={1}
          maxLength={MAX_INPUT_LENGTH}
          value={value}
          onChange={e => onChange(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              onSubmit()
            }
          }}
          placeholder="Ask about AI infra, K8s, projects"
          aria-label="Message the portfolio agent"
          className="min-h-11 w-full flex-1 resize-none rounded-xl border border-input bg-background px-3.5 py-2.5 text-base leading-snug placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-offset-0"
        />
        <Button type="submit" size="icon" disabled={!canSend} aria-label="Send">
          <Send />
        </Button>
      </form>
      {value.length > 0 && (
        <p className="mt-1.5 text-right text-sm text-muted-foreground tabular-nums">
          {value.length}/{MAX_INPUT_LENGTH}
        </p>
      )}
    </div>
  )
}
