import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { type AgentMessage } from '@/lib/agent-knowledge'
import { Message, type MessageContext } from './message'

interface MessageStreamProps extends MessageContext {
  messages: AgentMessage[]
}

export function MessageStream({ messages, ...ctx }: MessageStreamProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const endRef = useRef<HTMLDivElement>(null)
  const [showJumpToLatest, setShowJumpToLatest] = useState(false)

  const scrollToBottom = useCallback(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  // Pin to the latest message on open (mount) and on every update (streaming)
  useEffect(() => {
    scrollToBottom()
  }, [messages, scrollToBottom])

  const handleScroll = () => {
    const el = scrollRef.current
    if (!el) return
    setShowJumpToLatest(el.scrollHeight - el.scrollTop - el.clientHeight > 140)
  }

  const lastAssistantId = [...messages]
    .reverse()
    .find(m => m.role === 'assistant' && !m.streaming)?.id

  return (
    <div className="relative min-h-0 flex-1">
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        role="log"
        aria-live="polite"
        aria-label="Conversation with the portfolio agent"
        className="h-full space-y-5 overflow-y-auto p-4"
      >
        {messages.map(msg => (
          <Message
            key={msg.id}
            msg={msg}
            showSuggestions={msg.id === lastAssistantId}
            {...ctx}
          />
        ))}

        {ctx.isLoading && <ThinkingIndicator />}

        <div ref={endRef} />
      </div>

      {/* Jump to latest */}
      {showJumpToLatest && (
        <button
          onClick={scrollToBottom}
          aria-label="Scroll to latest message"
          className="absolute bottom-3 left-1/2 flex size-10 -translate-x-1/2 items-center justify-center rounded-full border border-border bg-card shadow-lg hover:bg-muted"
        >
          <ChevronDown className="size-4" />
        </button>
      )}
    </div>
  )
}

function ThinkingIndicator() {
  return (
    <div className="flex items-center gap-3 text-sm text-muted-foreground">
      <span className="flex gap-1">
        <span className="size-1.5 animate-bounce rounded-full bg-primary" />
        <span className="size-1.5 animate-bounce rounded-full bg-primary [animation-delay:120ms]" />
        <span className="size-1.5 animate-bounce rounded-full bg-primary [animation-delay:240ms]" />
      </span>
      <span>Looking that up…</span>
    </div>
  )
}
