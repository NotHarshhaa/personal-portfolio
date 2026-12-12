'use client'

import React from 'react'
import type { TerminalLog } from './types'

interface TerminalOutputProps {
  logs: TerminalLog[]
  onClear: () => void
}

export function TerminalOutput({ logs, onClear }: TerminalOutputProps) {
  if (logs.length === 0) return null

  return (
    <div className="max-h-60 shrink-0 space-y-4 overflow-y-auto border-b border-border bg-muted px-5 py-3">
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>Output</span>
        <button type="button" onClick={onClear} className="min-h-8 hover:text-foreground hover:underline">
          Clear
        </button>
      </div>
      {logs.map((log) => (
        <div key={log.id}>
          <div className="flex items-baseline gap-2 text-sm">
            <span aria-hidden className="text-primary select-none">
              ❯
            </span>
            <code className="font-medium">{log.command}</code>
            <span className="ml-auto text-muted-foreground">{log.timestamp}</span>
          </div>
          <div className="mt-1 pl-5">{log.output}</div>
        </div>
      ))}
    </div>
  )
}
