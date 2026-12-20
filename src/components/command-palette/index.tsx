'use client'

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { useRouter } from 'next/navigation'
import { useTheme } from 'next-themes'
import { Delete, Search, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { isMobileOrTablet } from '@/lib/utils'
import { useBodyScrollLock } from '@/hook/use-body-scroll-lock'
import type { TerminalLog } from './types'
import { buildCommands } from './command-actions'
import { TerminalOutput } from './terminal-output'
import { CommandList } from './command-list'

export function CommandPalette() {
  const [mounted, setMounted] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [terminalLogs, setTerminalLogs] = useState<TerminalLog[]>([])

  const router = useRouter()
  const { resolvedTheme, setTheme } = useTheme()
  const inputRef = useRef<HTMLInputElement>(null)
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    setMounted(true)
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
    }
  }, [])

  // Listen for global shortcut (⌘K or Ctrl+K) and custom open event
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setIsOpen((prev) => !prev)
      } else if (e.key === 'Escape' && isOpen) {
        setIsOpen(false)
      }
    }

    const handleCustomOpen = () => setIsOpen(true)

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('open-command-palette', handleCustomOpen)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('open-command-palette', handleCustomOpen)
    }
  }, [isOpen])

  // Lock body scroll when open, and auto-focus only on desktop
  useBodyScrollLock(isOpen)

  useEffect(() => {
    if (isOpen) {
      if (!isMobileOrTablet()) {
        const timer = setTimeout(() => inputRef.current?.focus(), 50)
        return () => clearTimeout(timer)
      }
    } else {
      setQuery('')
      setSelectedIndex(0)
    }
  }, [isOpen])

  const executeCliCommand = useCallback(
    (cmdRaw: string) => {
      if (isMobileOrTablet()) {
        inputRef.current?.blur()
      }
      const cmd = cmdRaw.trim().toLowerCase()
      const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

      let output: React.ReactNode = null

      if (cmd === 'help') {
        output = (
          <div className="space-y-1 text-sm">
            <p className="font-semibold text-foreground">Available CLI Commands:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-muted-foreground pt-1">
              <div><code className="text-foreground">cat about.txt</code> - View bio & platform focus</div>
              <div><code className="text-foreground">skills</code> - List tech stack & domains</div>
              <div><code className="text-foreground">status</code> - Query live telemetry & ping</div>
              <div><code className="text-foreground">projects</code> - List featured projects</div>
              <div><code className="text-foreground">contact</code> - View contact endpoints</div>
              <div><code className="text-foreground">theme</code> - Toggle dark/light theme</div>
              <div><code className="text-foreground">clear</code> - Clear terminal buffer</div>
            </div>
          </div>
        )
      } else if (cmd === 'cat' || cmd === 'cat about.txt' || cmd === 'about') {
        output = (
          <div className="space-y-1.5 text-sm text-muted-foreground">
            <p className="font-semibold text-foreground">Harshhaa Vardhan Reddy • AI Engineer</p>
            <p>Platforms, AI infrastructure, and agents that help teams ship faster.</p>
            <p>Specialties: Kubernetes, AWS, Terraform, Docker, MLOps, LLMOps, Model Context Protocol (MCP), and Multi-Agent Systems.</p>
            <p>Based in Hyderabad, India (IST / UTC+5:30).</p>
          </div>
        )
      } else if (cmd.startsWith('skills')) {
        output = (
          <div className="space-y-1 text-sm text-muted-foreground">
            <p className="font-semibold text-foreground">Technical Matrix:</p>
            <p>• Cloud: AWS, Azure, GCP</p>
            <p>• Platform: Kubernetes, Docker, Helm, ArgoCD, Terraform, Ansible</p>
            <p>• AI / MLOps: MCP, Python, LangGraph, LangChain, MLflow</p>
            <p>• Observability: Prometheus, Grafana</p>
          </div>
        )
      } else if (cmd === 'status' || cmd === 'ping') {
        output = (
          <div className="space-y-1 text-sm text-muted-foreground">
            <p className="font-semibold text-success">● Systems 100% Operational</p>
            <p>• Runtime: Next.js 16 (Turbopack Engine)</p>
            <p>• Ingress: TLS 1.3 Strict HTTPS • Edge Region: BOM1</p>
            <p>• Agent Engine: Ready • GitHub Telemetry: Synced</p>
          </div>
        )
      } else if (cmd === 'projects') {
        output = (
          <div className="space-y-1 text-sm text-muted-foreground">
            <p className="font-semibold text-foreground">Featured Crafts:</p>
            <p>• Docker Ultimate Guide (Production containerization practices)</p>
            <p>• Kubernetes Cheatsheet & Lab (Production cluster architecture)</p>
            <p>• Agentic AI Systems (MCP tool bindings & agent orchestration)</p>
            <p className="text-foreground underline cursor-pointer" onClick={() => { setIsOpen(false); router.push('/projects'); }}>
              → Navigate to full Projects Catalog
            </p>
          </div>
        )
      } else if (cmd === 'contact') {
        output = (
          <div className="space-y-1 text-sm text-muted-foreground">
            <p className="font-semibold text-foreground">Contact Endpoints:</p>
            <p>• Email: harshhaa03@gmail.com</p>
            <p>• GitHub: github.com/NotHarshhaa</p>
            <p>• LinkedIn: linkedin.com/in/harshhaa-vardhan-reddy</p>
            <p>• Telegram: @prodevopsguy</p>
          </div>
        )
      } else if (cmd === 'clear') {
        setTerminalLogs([])
        setQuery('')
        return
      } else if (cmd === 'theme') {
        const nextTheme = resolvedTheme === 'dark' ? 'light' : 'dark'
        setTheme(nextTheme)
        output = <p className="text-sm text-muted-foreground">Toggled theme to <strong className="text-foreground">{nextTheme}</strong>.</p>
      } else {
        output = (
          <p className="text-sm text-destructive">
            command not found: <code>{cmdRaw}</code>. Type <code className="text-foreground underline">help</code> for list.
          </p>
        )
      }

      setTerminalLogs((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          command: cmdRaw,
          output,
          timestamp: time
        }
      ])
      setQuery('')
    },
    [router, setTheme, resolvedTheme]
  )

  const copyEmail = useCallback(async () => {
    const email = 'harshhaa03@gmail.com'
    try {
      await navigator.clipboard.writeText(email)
    } catch {
      // Fallback for non-secure contexts / missing clipboard API
      try {
        const textarea = document.createElement('textarea')
        textarea.value = email
        textarea.style.position = 'fixed'
        textarea.style.opacity = '0'
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand('copy')
        document.body.removeChild(textarea)
      } catch {
        // Clipboard unavailable — surface the address via the contact CLI output
        executeCliCommand('contact')
        return
      }
    }
    setCopiedEmail(true)
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
    copyTimerRef.current = setTimeout(() => setCopiedEmail(false), 2000)
  }, [executeCliCommand])

  const commands = useMemo(
    () =>
      buildCommands({
        router,
        theme: resolvedTheme,
        setTheme,
        setIsOpen,
        copiedEmail,
        copyEmail
      }),
    [router, resolvedTheme, setTheme, setIsOpen, copiedEmail, copyEmail]
  )

  const filteredCommands = useMemo(() => {
    if (!query.trim()) return commands
    const q = query.toLowerCase().trim()
    return commands.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q)
    )
  }, [commands, query])

  // Reset selected index when query changes
  useEffect(() => {
    setSelectedIndex(0)
  }, [query])

  // Handle arrow key navigation & execution
  const handleKeyDownInInput = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIndex((prev) => (prev + 1) % Math.max(1, filteredCommands.length))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % Math.max(1, filteredCommands.length))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      const trimmed = query.trim().toLowerCase()
      const CLI_KEYWORDS = ['help', 'cat', 'skills', 'status', 'ping', 'projects', 'contact', 'clear', 'theme', 'cat about.txt', 'about']
      const isExactCliCommand = CLI_KEYWORDS.includes(trimmed)

      // Run the CLI when the query exactly names a CLI command (and the user
      // hasn't moved arrow selection onto another item) or when nothing matched.
      if ((isExactCliCommand && selectedIndex === 0) || filteredCommands.length === 0) {
        executeCliCommand(query)
      } else if (filteredCommands[selectedIndex]) {
        filteredCommands[selectedIndex].action()
      }
    }
  }

  if (!mounted) return null

  return (
    <>
      {isOpen && typeof document !== 'undefined' && createPortal(
        <>
          {/* Backdrop */}
          <div
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-[100] animate-in bg-black/32 fade-in-0"
          />

          {/* Modal Container */}
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Search and commands"
            className="fixed inset-x-3 top-[8%] z-[100] mx-auto flex max-h-[80dvh] max-w-2xl flex-col overflow-hidden animate-in rounded-2xl bg-popover shadow-e3 duration-200 fade-in-0 zoom-in-95 sm:top-[12%]"
          >
            <div className="flex shrink-0 items-center gap-1 p-2 pb-1">
              <div className="search-bar min-w-0 flex-1">
                <span aria-hidden>
                  <Search />
                </span>
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleKeyDownInInput}
                  aria-label="Search or type a command"
                  placeholder="Search, or type a command like help"
                />
                {query && (
                  <button type="button" onClick={() => setQuery('')} aria-label="Clear search">
                    <Delete className="size-5" />
                  </button>
                )}
              </div>
              <Button
                variant="ghost"
                size="icon-round"
                onClick={() => setIsOpen(false)}
                aria-label="Close"
              >
                <X />
              </Button>
            </div>

            <TerminalOutput logs={terminalLogs} onClear={() => setTerminalLogs([])} />

            <CommandList
              query={query}
              filteredCommands={filteredCommands}
              selectedIndex={selectedIndex}
              setSelectedIndex={setSelectedIndex}
            />

            <div className="flex shrink-0 flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 pt-1 pb-3 text-sm text-muted-foreground">
              <div className="flex flex-wrap items-center gap-x-4">
                <span>Commands:</span>
                {['help', 'skills', 'status', 'cat about.txt'].map((command) => (
                  <button
                    key={command}
                    type="button"
                    onClick={() => executeCliCommand(command)}
                    className="min-h-8 font-mono text-foreground hover:underline"
                  >
                    {command}
                  </button>
                ))}
              </div>
              <span className="max-sm:hidden">↑↓ to move, Enter to open</span>
            </div>
          </div>
        </>,
        document.body
      )}
    </>
  )
}

export * from './types'
export * from './command-actions'
export * from './terminal-output'
export * from './command-list'
