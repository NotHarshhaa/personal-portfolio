'use client'

import { useEffect, useState } from 'react'
import { Eye } from 'lucide-react'

/** Profile view counter. Shows a placeholder until the count has loaded. */
export function ViewsCount() {
  const [views, setViews] = useState<number | null>(null)

  useEffect(() => {
    let cancelled = false

    async function load() {
      let counted: string | null = null
      try {
        // Count one visit per browser session so refreshes don't inflate it
        counted = sessionStorage.getItem('views-counted')
      } catch {
        // Storage unavailable (private/sandboxed context)
      }

      try {
        const res = await fetch('/api/views', { method: counted ? 'GET' : 'POST' })
        if (!res.ok) throw new Error(`views API error: ${res.status}`)
        const data = await res.json()
        if (!counted) {
          try {
            sessionStorage.setItem('views-counted', '1')
          } catch {
            // Ignore storage write errors
          }
        }
        if (!cancelled && typeof data?.views === 'number') setViews(data.views)
      } catch {
        // Show nothing on failure rather than a wrong count
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <li className="flex items-center gap-2 tabular-nums">
      <Eye aria-hidden className="size-4 shrink-0" />
      {views === null ? '…' : views.toLocaleString('en')} views
    </li>
  )
}
