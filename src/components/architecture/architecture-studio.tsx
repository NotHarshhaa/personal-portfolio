'use client'

import React, { useState, useMemo, useEffect, useCallback, useRef } from 'react'
import { useSearchParams } from 'next/navigation'
import {
  ARCHITECTURES,
  type ArchitectureSystem,
  type ArchitectureNode,
  generateMermaidDiagram
} from '@/data/architectures'
import { cn } from '@/lib/utils'
import { Check, Download, Play, Share2, X, Zap } from 'lucide-react'
import { Card, PageHeader, Section } from '../section'
import { Button } from '../ui/button'
import { Switch } from '../ui/switch'
import { FlowCanvas } from './flow-canvas'
import { NodeInspector, type InspectorTab } from './node-inspector'

interface TelemetryPacket {
  id: string
  timestamp: string
  source: string
  target: string
  protocol: string
  latency: number
  status: '200 OK' | 'SYN_ACK' | 'STREAMING' | 'RECONCILED'
}

export function ArchitectureStudio() {
  const searchParams = useSearchParams()

  const initialSystem = useMemo(() => {
    const paramSystem = searchParams.get('system')
    return ARCHITECTURES.find((a) => a.id === paramSystem) ?? ARCHITECTURES[0]!
  }, [searchParams])

  const initialNodeId = useMemo(() => {
    const paramNode = searchParams.get('node')
    if (paramNode && initialSystem.nodes.some((n) => n.id === paramNode)) {
      return paramNode
    }
    return initialSystem.nodes[0]?.id ?? 'backstage'
  }, [initialSystem, searchParams])

  const [selectedArchId, setSelectedArchId] = useState<string>(initialSystem.id)
  const [selectedNodeId, setSelectedNodeId] = useState<string>(initialNodeId)
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null)
  const [simulateFlow, setSimulateFlow] = useState<boolean>(true)

  // Trace walkthrough state
  const [isTraceMode, setIsTraceMode] = useState<boolean>(false)
  const [currentTraceStep, setCurrentTraceStep] = useState<number>(0)
  const [isAutoPlayingTrace, setIsAutoPlayingTrace] = useState<boolean>(false)

  // Inspector tab & copy state
  const [inspectorTab, setInspectorTab] = useState<InspectorTab>('code')
  const [copiedCode, setCopiedCode] = useState<boolean>(false)
  const [copiedMermaid, setCopiedMermaid] = useState<boolean>(false)
  const [copiedShareLink, setCopiedShareLink] = useState<boolean>(false)

  // Live Traffic Simulation state
  const [isTrafficSimulating, setIsTrafficSimulating] = useState<boolean>(false)
  const [telemetryLogs, setTelemetryLogs] = useState<TelemetryPacket[]>([])
  const trafficTimerRef = useRef<NodeJS.Timeout | null>(null)

  // Active architecture
  const activeArch: ArchitectureSystem = useMemo(() => {
    return ARCHITECTURES.find((a) => a.id === selectedArchId) || ARCHITECTURES[0]!
  }, [selectedArchId])

  // Active node
  const activeNode: ArchitectureNode = useMemo(() => {
    return (
      activeArch.nodes.find((n) => n.id === selectedNodeId) ||
      activeArch.nodes[0]!
    )
  }, [activeArch, selectedNodeId])

  // Active trace step
  const activeStep = useMemo(() => {
    return activeArch.traceSteps?.[currentTraceStep] || null
  }, [activeArch, currentTraceStep])

  // Upstream & Downstream connections
  const upstreamNodes = useMemo(() => {
    const fromIds = activeArch.edges
      .filter((e) => e.to === selectedNodeId)
      .map((e) => e.from)
    return activeArch.nodes.filter((n) => fromIds.includes(n.id))
  }, [activeArch, selectedNodeId])

  const downstreamNodes = useMemo(() => {
    const toIds = activeArch.edges
      .filter((e) => e.from === selectedNodeId)
      .map((e) => e.to)
    return activeArch.nodes.filter((n) => toIds.includes(n.id))
  }, [activeArch, selectedNodeId])

  // Sync selected node with trace step when trace mode is on
  useEffect(() => {
    if (isTraceMode && activeStep) {
      setSelectedNodeId(activeStep.activeNodeId)
    }
  }, [isTraceMode, activeStep])

  // Auto-play trace steps
  useEffect(() => {
    if (!isTraceMode || !isAutoPlayingTrace || !activeArch.traceSteps?.length) return

    const timer = setInterval(() => {
      setCurrentTraceStep((prev) => {
        if (prev >= activeArch.traceSteps.length - 1) {
          return 0
        }
        return prev + 1
      })
    }, 3000)

    return () => clearInterval(timer)
  }, [isTraceMode, isAutoPlayingTrace, activeArch.traceSteps])

  // Handle system selection
  const handleSelectArch = (archId: string) => {
    // Stop any in-flight traffic simulation so it can't keep
    // selecting node ids from the previous system's topology
    if (trafficTimerRef.current) {
      clearInterval(trafficTimerRef.current)
      trafficTimerRef.current = null
    }
    setIsTrafficSimulating(false)
    setTelemetryLogs([])

    setSelectedArchId(archId)
    const targetArch = ARCHITECTURES.find((a) => a.id === archId) || ARCHITECTURES[0]!
    setSelectedNodeId(targetArch.nodes[0]?.id || '')
    setCurrentTraceStep(0)
    setIsAutoPlayingTrace(false)
    setIsTraceMode(false)
  }

  // Trigger simulated traffic burst
  const handleTriggerTrafficSimulation = useCallback(() => {
    const edges = activeArch.edges
    if (!edges.length) return

    setIsTraceMode(false)
    setIsAutoPlayingTrace(false)
    setIsTrafficSimulating(true)

    let step = 0
    if (trafficTimerRef.current) clearInterval(trafficTimerRef.current)

    trafficTimerRef.current = setInterval(() => {
      if (step >= edges.length) {
        if (trafficTimerRef.current) clearInterval(trafficTimerRef.current)
        setIsTrafficSimulating(false)
        return
      }

      const edge = edges[step]
      if (edge) {
        setSelectedNodeId(edge.to)
        const newPacket: TelemetryPacket = {
          id: Math.random().toString(36).slice(2, 8),
          timestamp: new Date().toLocaleTimeString('en-US', { hour12: false }),
          source: edge.from,
          target: edge.to,
          protocol: edge.protocol,
          latency: Math.floor(Math.random() * 28) + 4,
          status: step === edges.length - 1 ? 'RECONCILED' : '200 OK'
        }
        setTelemetryLogs((prev) => [newPacket, ...prev.slice(0, 7)])
      }
      step++
    }, 750)
  }, [activeArch])

  // Cleanup traffic timer
  useEffect(() => {
    return () => {
      if (trafficTimerRef.current) clearInterval(trafficTimerRef.current)
    }
  }, [])

  // Copy code snippet
  const handleCopyCode = useCallback(async () => {
    if (!activeNode.codeSnippet?.code) return
    try {
      await navigator.clipboard.writeText(activeNode.codeSnippet.code)
      setCopiedCode(true)
      setTimeout(() => setCopiedCode(false), 2000)
    } catch {
      // fallback
    }
  }, [activeNode])

  // Copy Mermaid definition
  const handleCopyMermaid = useCallback(async () => {
    try {
      const code = generateMermaidDiagram(activeArch)
      await navigator.clipboard.writeText(code)
      setCopiedMermaid(true)
      setTimeout(() => setCopiedMermaid(false), 2000)
    } catch {
      // fallback
    }
  }, [activeArch])

  // Export SVG directly from DOM
  const handleExportSvg = useCallback(() => {
    const svgEl = document.getElementById('architecture-svg-canvas')
    if (!svgEl) return

    const serializer = new XMLSerializer()
    const source = serializer.serializeToString(svgEl)
    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${activeArch.id}-architecture.svg`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }, [activeArch])

  // Export Mermaid file
  const handleExportMermaid = useCallback(() => {
    const mermaidCode = generateMermaidDiagram(activeArch)
    const blob = new Blob([mermaidCode], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${activeArch.id}-diagram.mmd`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }, [activeArch])

  // Copy share link
  const handleCopyShareLink = useCallback(async () => {
    try {
      const url = typeof window !== 'undefined'
        ? `${window.location.origin}/architecture?system=${activeArch.id}&node=${selectedNodeId}`
        : ''
      await navigator.clipboard.writeText(url)
      setCopiedShareLink(true)
      setTimeout(() => setCopiedShareLink(false), 2000)
    } catch {
      // fallback
    }
  }, [activeArch, selectedNodeId])

  const toggleTrace = () => {
    const next = !isTraceMode
    setIsTraceMode(next)
    setIsAutoPlayingTrace(next)
    if (next) setCurrentTraceStep(0)
  }

  return (
    <>
      <PageHeader title="Architecture lab">
        Explore interactive system designs built for enterprise scale. Follow a request through
        each system and inspect the Kubernetes manifests, Terraform modules, and Model Context
        Protocol (MCP) servers behind it.
      </PageHeader>

      <div className="mt-8 flex flex-col gap-12">
        <Section id="systems" title="Choose a system">
          <ul className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
            {ARCHITECTURES.map((arch) => {
              const isSelected = arch.id === selectedArchId
              return (
                <li key={arch.id}>
                  <button
                    type="button"
                    data-ripple
                    aria-pressed={isSelected}
                    onClick={() => handleSelectArch(arch.id)}
                    className={cn(
                      'flex h-full w-full flex-col rounded-2xl p-6 text-left transition-[background-color,box-shadow]',
                      isSelected
                        ? 'bg-primary-container text-primary-container-foreground'
                        : 'bg-card hover:shadow-e2'
                    )}
                  >
                    <span className="text-sm font-medium text-primary">{arch.badge}</span>
                    <span className="mt-1 font-heading text-lg leading-snug font-semibold">
                      {arch.title}
                    </span>
                    <span className="mt-2 mb-4 text-sm text-muted-foreground">
                      {arch.subtitle}
                    </span>
                    <span className="mt-auto text-sm text-muted-foreground">
                      {arch.nodes.length} components
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </Section>

        <Section id="diagram" title={activeArch.title} description={activeArch.description}>
          <Card className="overflow-hidden">
            <div className="m-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-muted p-3">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <Button
                  size="sm"
                  onClick={handleTriggerTrafficSimulation}
                  disabled={isTrafficSimulating}
                >
                  <Zap />
                  {isTrafficSimulating ? 'Sending…' : 'Simulate traffic'}
                </Button>
                <Button variant="outline" size="sm" aria-pressed={isTraceMode} onClick={toggleTrace}>
                  {isTraceMode ? <X /> : <Play />}
                  {isTraceMode ? 'End walkthrough' : 'Walk me through it'}
                </Button>
                <Switch
                  label="Animate flow"
                  checked={simulateFlow}
                  onCheckedChange={setSimulateFlow}
                />
              </div>
              <div className="flex flex-wrap gap-2">
                <Button variant="secondary" size="sm" onClick={handleExportSvg}>
                  <Download />
                  SVG
                  <span className="sr-only">download</span>
                </Button>
                <Button variant="secondary" size="sm" onClick={handleExportMermaid}>
                  <Download />
                  Mermaid
                  <span className="sr-only">download</span>
                </Button>
                <Button variant="secondary" size="sm" onClick={handleCopyShareLink}>
                  {copiedShareLink ? <Check className="text-primary" /> : <Share2 />}
                  {copiedShareLink ? 'Link copied' : 'Share'}
                </Button>
              </div>
            </div>

            <FlowCanvas
              activeArch={activeArch}
              selectedNodeId={selectedNodeId}
              hoveredNodeId={hoveredNodeId}
              setSelectedNodeId={setSelectedNodeId}
              setHoveredNodeId={setHoveredNodeId}
              simulateFlow={simulateFlow}
              isTraceMode={isTraceMode}
              activeStep={activeStep}
              currentTraceStep={currentTraceStep}
              isAutoPlayingTrace={isAutoPlayingTrace}
              onPrevStep={() => {
                setCurrentTraceStep((prev) => Math.max(0, prev - 1))
                setIsAutoPlayingTrace(false)
              }}
              onNextStep={() => {
                setCurrentTraceStep((prev) => Math.min(activeArch.traceSteps.length - 1, prev + 1))
                setIsAutoPlayingTrace(false)
              }}
              onSeekStep={(step) => {
                setCurrentTraceStep(step)
                setIsAutoPlayingTrace(false)
              }}
              onTogglePlay={() => setIsAutoPlayingTrace(!isAutoPlayingTrace)}
            />

            {telemetryLogs.length > 0 && <TrafficLog packets={telemetryLogs} />}

            <div className="border-t border-border">
              <NodeInspector
                activeNode={activeNode}
                activeArch={activeArch}
                upstreamNodes={upstreamNodes}
                downstreamNodes={downstreamNodes}
                onSelectNode={setSelectedNodeId}
                inspectorTab={inspectorTab}
                setInspectorTab={setInspectorTab}
                copiedCode={copiedCode}
                copiedMermaid={copiedMermaid}
                onCopyCode={handleCopyCode}
                onCopyMermaid={handleCopyMermaid}
              />
            </div>
          </Card>
        </Section>
      </div>
    </>
  )
}

function TrafficLog({ packets }: { packets: TelemetryPacket[] }) {
  return (
    <div className="overflow-x-auto border-t border-border p-5 sm:p-6">
      <table className="w-full min-w-[640px] text-left text-sm">
        <caption className="mb-3 text-left font-heading text-lg font-semibold">
          Simulated traffic
        </caption>
        <thead className="text-muted-foreground">
          <tr>
            {['Time', 'Hop', 'Protocol', 'Latency', 'Status'].map((heading) => (
              <th key={heading} scope="col" className="pb-2 font-normal">
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border tabular-nums">
          {packets.map((packet) => (
            <tr key={packet.id}>
              <td className="py-2 text-muted-foreground">{packet.timestamp}</td>
              <td className="py-2 font-medium">
                {packet.source} → {packet.target}
              </td>
              <td className="py-2 text-muted-foreground">{packet.protocol}</td>
              <td className="py-2">{packet.latency}ms</td>
              <td className="py-2 text-primary">{packet.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
