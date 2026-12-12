import { Check, Copy } from 'lucide-react'
import { type AgentMessage } from '@/lib/agent-knowledge'
import { cn } from '@/lib/utils'
import { FormattedText } from './formatted-text'

/** State and callbacks shared by every message in the stream */
export interface MessageContext {
  isLoading: boolean
  streamingActive: boolean
  copiedId: string | null
  onSkipStream: () => void
  onSend: (text: string) => void
  onCopy: (msg: AgentMessage) => void
  onNavigate: () => void
}

interface MessageProps extends MessageContext {
  msg: AgentMessage
  /** Only the latest assistant reply offers follow-up chips */
  showSuggestions: boolean
}

export function Message({
  msg,
  showSuggestions,
  isLoading,
  streamingActive,
  copiedId,
  onSkipStream,
  onSend,
  onCopy,
  onNavigate,
}: MessageProps) {
  if (msg.role === 'user') {
    return (
      <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-primary px-4 py-2.5 break-words whitespace-pre-wrap text-primary-foreground">
        {msg.content}
      </p>
    )
  }

  return (
    <div className="space-y-3">
      <AssistantMessage
        msg={msg}
        copiedId={copiedId}
        onSkipStream={onSkipStream}
        onCopy={onCopy}
        onNavigate={onNavigate}
      />

      {/* Suggested Questions — latest reply only */}
      {showSuggestions && !isLoading && !streamingActive && (
        <SuggestionChips
          suggestions={msg.suggestions}
          isLoading={isLoading}
          onSend={onSend}
        />
      )}
    </div>
  )
}

function AssistantMessage({
  msg,
  copiedId,
  onSkipStream,
  onCopy,
  onNavigate,
}: {
  msg: AgentMessage
  copiedId: string | null
  onSkipStream: () => void
  onCopy: (msg: AgentMessage) => void
  onNavigate: () => void
}) {
  return (
    <div
      className={cn(
        'w-fit max-w-full rounded-2xl rounded-bl-md bg-muted px-4 py-3',
        msg.isError && 'border border-destructive'
      )}
    >
      {/* Content — click to skip the streaming reveal */}
      <div
        onClick={msg.streaming ? onSkipStream : undefined}
        title={msg.streaming ? 'Click to reveal instantly' : undefined}
        className={cn(msg.streaming && 'cursor-pointer')}
      >
        <FormattedText text={msg.content} onNavigate={onNavigate} />
        {msg.streaming && (
          <span
            aria-hidden
            className="ml-0.5 inline-block h-4 w-1.5 bg-primary animate-pulse align-middle"
          />
        )}
      </div>

      {/* Actions: timestamp + copy */}
      {!msg.streaming && (
        <div className="mt-2 flex items-center justify-between gap-4 text-sm text-muted-foreground">
          <span className="tabular-nums">{msg.timestamp}</span>
          {!msg.isError && (
            <button
              type="button"
              onClick={() => onCopy(msg)}
              aria-label="Copy reply"
              className="inline-flex min-h-8 items-center gap-1.5 hover:text-foreground"
            >
              {copiedId === msg.id ? (
                <>
                  <Check className="size-4 text-primary" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="size-4" />
                  Copy
                </>
              )}
            </button>
          )}
        </div>
      )}
    </div>
  )
}

function SuggestionChips({
  suggestions,
  isLoading,
  onSend,
}: {
  suggestions?: string[]
  isLoading: boolean
  onSend: (text: string) => void
}) {
  if (!suggestions || suggestions.length === 0) return null

  return (
    <div className="flex flex-wrap gap-2">
      {suggestions.map(suggestion => (
        <button
          key={suggestion}
          type="button"
          onClick={() => onSend(suggestion)}
          disabled={isLoading}
          className="min-h-9 rounded-2xl border border-border bg-card px-3.5 py-1.5 text-left text-sm hover:border-primary hover:text-primary disabled:opacity-50"
        >
          {suggestion}
        </button>
      ))}
    </div>
  )
}
