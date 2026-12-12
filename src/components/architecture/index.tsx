'use client'

import { useState, useMemo, useEffect, useCallback } from 'react'
import {
  ARCHITECTURES,
  type ArchitectureSystem,
  type ArchitectureNode,
  generateMermaidDiagram
} from '@/data/architectures'
import { Maximize2, Play, X } from 'lucide-react'
import { Card, Section, SectionLink, pillClass, pillRowClass } from '../section'
import { Button } from '../ui/button'
import { Modal } from '../ui/modal'
import { FlowCanvas } from './flow-canvas'
import { NodeInspector, type InspectorTab } from './node-inspector'

export function ArchitectureDiagrams() {
  const [selectedArchId, setSelectedArchId] = useState<string>('agentic-mcp')
  const [selectedNodeId, setSelectedNodeId] = useState<string>('orchestrator')
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null)
  const [simulateFlow, setSimulateFlow] = useState<boolean>(true)

  // Interactive Trace Mode
  const [isTraceMode, setIsTraceMode] = useState<boolean>(false)
  const [currentTraceStep, setCurrentTraceStep] = useState<number>(0)
  const [isAutoPlayingTrace, setIsAutoPlayingTrace] = useState<boolean>(false)

  // Inspector Tabs
  const [inspectorTab, setInspectorTab] = useState<InspectorTab>('specs')
  const [copiedCode, setCopiedCode] = useState<boolean>(false)
  const [copiedMermaid, setCopiedMermaid] = useState<boolean>(false)

  // Fullscreen Modal
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false)

  const activeArch: ArchitectureSystem = useMemo(() => {
    return ARCHITECTURES.find((a) => a.id === selectedArchId) || ARCHITECTURES[0]!
  }, [selectedArchId])

  const activeNode: ArchitectureNode = useMemo(() => {
    return (
      activeArch.nodes.find((n) => n.id === selectedNodeId) ||
      activeArch.nodes[0]!
    )
  }, [activeArch, selectedNodeId])

  // Current active trace step object
  const activeStep = useMemo(() => {
    return activeArch.traceSteps?.[currentTraceStep] || null
  }, [activeArch, currentTraceStep])

  // Sync selected node with trace step when in trace mode
  useEffect(() => {
    if (isTraceMode && activeStep) {
      setSelectedNodeId(activeStep.activeNodeId)
    }
  }, [isTraceMode, activeStep])

  // Auto-advance trace steps
  useEffect(() => {
    if (!isTraceMode || !isAutoPlayingTrace || !activeArch.traceSteps?.length) return

    const timer = setInterval(() => {
      setCurrentTraceStep((prev) => {
        if (prev >= activeArch.traceSteps.length - 1) {
          return 0
        }
        return prev + 1
      })
    }, 2800)

    return () => clearInterval(timer)
  }, [isTraceMode, isAutoPlayingTrace, activeArch.traceSteps])

  // Reset trace step when changing architecture
  const handleSelectArch = (archId: string) => {
    setSelectedArchId(archId)
    const targetArch = ARCHITECTURES.find((a) => a.id === archId) || ARCHITECTURES[0]!
    setSelectedNodeId(targetArch.nodes[1]?.id || targetArch.nodes[0]?.id || '')
    setCurrentTraceStep(0)
    setIsAutoPlayingTrace(false)
  }

  const closeFullscreen = useCallback(() => setIsFullscreen(false), [])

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

  // Copy Mermaid diagram definition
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

  // Upstream and Downstream connections for selected node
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

  const handleToggleTraceMode = () => {
    const nextMode = !isTraceMode
    setIsTraceMode(nextMode)
    if (nextMode) {
      setCurrentTraceStep(0)
      setIsAutoPlayingTrace(true)
    } else {
      setIsAutoPlayingTrace(false)
    }
  }

  const canvas = (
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
      onTogglePlay={() => setIsAutoPlayingTrace(!isAutoPlayingTrace)}
    />
  )

  const inspector = (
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
  )

  return (
    <Section
      id="architectures"
      title="System architectures"
      description="Pick a system, then select any component to see how it works."
      action={<SectionLink href="/architecture">Open the architecture lab</SectionLink>}
    >
      <div role="group" aria-label="Systems" className={pillRowClass}>
        {ARCHITECTURES.map((arch) => (
          <button
            key={arch.id}
            type="button"
            aria-pressed={arch.id === selectedArchId}
            onClick={() => handleSelectArch(arch.id)}
            className={pillClass(arch.id === selectedArchId)}
          >
            {arch.title}
          </button>
        ))}
      </div>

      <Card className="mt-3 overflow-hidden">
        <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-4 p-5 sm:p-6">
          <div className="max-w-2xl min-w-0">
            <h3 className="text-lg font-semibold">{activeArch.subtitle}</h3>
            <p className="mt-1 text-muted-foreground">{activeArch.description}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              aria-pressed={isTraceMode}
              onClick={handleToggleTraceMode}
            >
              {isTraceMode ? <X /> : <Play />}
              {isTraceMode ? 'End walkthrough' : 'Walk me through it'}
            </Button>
            <Button
              variant="outline"
              size="sm"
              aria-pressed={simulateFlow}
              onClick={() => setSimulateFlow(!simulateFlow)}
            >
              {simulateFlow ? 'Stop animation' : 'Animate flow'}
            </Button>
            <Button variant="outline" size="sm" onClick={() => setIsFullscreen(true)}>
              <Maximize2 />
              Expand
            </Button>
          </div>
        </div>
        <div className="border-t border-border">{!isFullscreen && canvas}</div>
        <div className="border-t border-border">{inspector}</div>
      </Card>

      <Modal
        title={activeArch.title}
        open={isFullscreen}
        onClose={closeFullscreen}
        className="max-h-[92dvh] max-w-7xl"
      >
        <div className="overflow-y-auto">
          {canvas}
          <div className="border-t border-border">{inspector}</div>
        </div>
      </Modal>
    </Section>
  )
}
