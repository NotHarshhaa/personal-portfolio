'use client'

import { useCallback, useEffect, useState } from 'react'
import { AlertTriangle, RefreshCw, ShieldCheck } from 'lucide-react'
import { cn } from '@/lib/utils'
import { IconTile } from './section'
import { Button } from './ui/button'
import { Modal } from './ui/modal'

interface ServiceStatus {
  name: string
  status: string
  protocol?: string
  version?: string
  engine?: string
  rateLimit?: string
}

interface TelemetryData {
  status: string
  system: string
  timestamp: string
  uptimeSeconds: number
  region: string
  clientIP: string
  runtime: string
  services: ServiceStatus[]
  cluster: {
    nodes: number
    readyNodes: number
    podsRunning: number
    memoryStatus: string
  }
  latencyCheckMs: number
}

// Every mounted widget subscribes to one interval, so /api/health is polled once.
type HealthListener = (
  telemetry: TelemetryData | null,
  latency: number | null,
  hasError: boolean
) => void

const healthListeners = new Set<HealthListener>()
let healthInterval: ReturnType<typeof setInterval> | null = null
let latestTelemetry: TelemetryData | null = null
let latestLatency: number | null = null
let latestError = false

async function pollHealth(): Promise<void> {
  const start = performance.now()
  try {
    const res = await fetch('/api/health', { cache: 'no-store' })
    const ping = Math.round(performance.now() - start)
    if (res.ok) {
      latestLatency = ping
      latestTelemetry = await res.json()
      latestError = false
    } else {
      latestLatency = null
      latestError = true
    }
  } catch {
    latestLatency = null
    latestError = true
  }
  for (const listener of healthListeners) {
    listener(latestTelemetry, latestLatency, latestError)
  }
}

function subscribeToHealth(listener: HealthListener): () => void {
  healthListeners.add(listener)
  // Serve the cached snapshot immediately, then start polling if this is the
  // first subscriber on the page
  listener(latestTelemetry, latestLatency, latestError)
  if (!healthInterval) {
    pollHealth()
    healthInterval = setInterval(pollHealth, 30000)
  }
  return () => {
    healthListeners.delete(listener)
    if (healthListeners.size === 0 && healthInterval) {
      clearInterval(healthInterval)
      healthInterval = null
    }
  }
}

const FALLBACK_SERVICES: ServiceStatus[] = [
  { name: 'Edge Ingress & CDN', status: 'healthy', protocol: 'TLS 1.3 / HTTP2' },
  { name: 'Next.js App Runtime', status: 'healthy', version: 'v16.2.12' },
  { name: 'AI Portfolio Agent', status: 'ready', engine: 'Grounded v1.0' },
  { name: 'GitHub Telemetry Sync', status: 'healthy', rateLimit: 'OK' }
]

/** Site status link that opens the health details. */
export function TelemetryWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [latency, setLatency] = useState<number | null>(null)
  const [telemetry, setTelemetry] = useState<TelemetryData | null>(null)
  const [hasError, setHasError] = useState(false)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const close = useCallback(() => setIsOpen(false), [])

  const refreshHealth = () => {
    setIsRefreshing(true)
    pollHealth().finally(() => setIsRefreshing(false))
  }

  useEffect(
    () =>
      subscribeToHealth((nextTelemetry, nextLatency, nextError) => {
        setTelemetry(nextTelemetry)
        setLatency(nextLatency)
        setHasError(nextError)
      }),
    []
  )

  const stats = [
    {
      label: 'Response time',
      value: hasError ? 'Timeout' : latency !== null ? `${latency}ms` : 'Checking…'
    },
    { label: 'Edge region', value: telemetry?.region || 'BOM1' },
    {
      label: 'Nodes ready',
      value: `${telemetry?.cluster?.readyNodes || 3}/${telemetry?.cluster?.nodes || 3}`
    },
    { label: 'Runtime', value: telemetry?.runtime || 'Next.js 16' }
  ]

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex min-h-9 items-center gap-2 hover:text-foreground hover:underline"
      >
        <span
          aria-hidden
          className={cn('size-2 rounded-full', hasError ? 'bg-warning' : 'bg-primary')}
        />
        {hasError ? 'Site status: degraded' : 'Site status: operational'}
      </button>

      <Modal
        title="Site status"
        open={isOpen}
        onClose={close}
        actions={
          <Button
            variant="ghost"
            size="icon-round"
            onClick={refreshHealth}
            disabled={isRefreshing}
            aria-label="Refresh status"
            title="Refresh"
          >
            <RefreshCw className={cn(isRefreshing && 'animate-spin')} />
          </Button>
        }
      >
        <div className="space-y-6 overflow-y-auto px-6 pt-2 pb-6 text-base text-foreground">
          <div className="flex items-center gap-4">
            <IconTile
              icon={hasError ? AlertTriangle : ShieldCheck}
              className={cn(hasError && 'bg-warning/10 text-warning')}
            />
            <div>
              <p className="font-medium">
                {hasError ? 'Health check degraded' : 'All systems operational'}
              </p>
              <p className="text-sm text-muted-foreground">
                {hasError
                  ? 'The last health check failed. Refresh to try again.'
                  : telemetry
                    ? `Running for ${Math.floor(telemetry.uptimeSeconds / 60)} minutes since the last restart.`
                    : 'Checking the health endpoint…'}
              </p>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-4 rounded-2xl bg-muted p-4 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="min-w-0">
                <dt className="text-sm text-muted-foreground">{stat.label}</dt>
                <dd className="font-medium break-words tabular-nums">{stat.value}</dd>
              </div>
            ))}
          </dl>

          <div>
            <h3 className="font-semibold">Services</h3>
            <ul className="mt-1 divide-y divide-border">
              {(telemetry?.services || FALLBACK_SERVICES).map((service) => (
                <li
                  key={service.name}
                  className="flex flex-wrap items-center justify-between gap-x-4 py-3"
                >
                  <span className="font-medium">{service.name}</span>
                  <span className="flex items-center gap-4 text-sm">
                    <span className="text-muted-foreground">
                      {service.protocol || service.version || service.engine || service.rateLimit}
                    </span>
                    <span className="font-medium text-primary capitalize">{service.status}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <p className="text-sm text-muted-foreground">
            Polled live from <code>/api/health</code> every 30 seconds.
          </p>
        </div>
      </Modal>
    </>
  )
}
