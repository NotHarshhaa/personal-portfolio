'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { cn } from '@/lib/utils'

type CopyButtonProps = {
  text: string
  className?: string
  /** Always visible; otherwise revealed on parent `group` hover */
  alwaysVisible?: boolean
}

/** Copy-to-clipboard button with a transient check confirmation.
 *  Ported from the RhythmDoshi v2 reference portfolio. */
export function CopyButton({
  text,
  className,
  alwaysVisible = false
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      try {
        const textarea = document.createElement('textarea')
        textarea.value = text
        textarea.style.position = 'fixed'
        textarea.style.opacity = '0'
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand('copy')
        document.body.removeChild(textarea)
      } catch {
        return
      }
    }
    setCopied(true)
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setCopied(false), 1500)
  }

  return (
    <button
      type="button"
      aria-label={copied ? 'Copied to clipboard' : 'Copy to clipboard'}
      onClick={handleCopy}
      className={cn(
        'text-muted-foreground transition-all duration-200 hover:text-foreground',
        alwaysVisible
          ? 'inline-flex'
          : 'translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-focus-within:translate-x-0 group-focus-within:opacity-100',
        className
      )}
    >
      {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
    </button>
  )
}
