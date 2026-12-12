'use client'

import { useEffect, useRef } from 'react'
import type { ArchitectureSystem, TraceStep } from '@/data/architectures'
import { cn } from '@/lib/utils'
import { pillClass, pillRowClass } from '../section'
import { getNodePos } from './node-position'
import { TraceController } from './trace-controller'

interface FlowCanvasProps {
  activeArch: ArchitectureSystem
  selectedNodeId: string
  hoveredNodeId: string | null
  setSelectedNodeId: (id: string) => void
  setHoveredNodeId: (id: string | null) => void
  simulateFlow: boolean
  isTraceMode: boolean
  activeStep: TraceStep | null
  currentTraceStep: number
  isAutoPlayingTrace: boolean
  onPrevStep: () => void
  onNextStep: () => void
  onTogglePlay: () => void
}

const NODE_WIDTH = 164
const NODE_HEIGHT = 92
const LINE_CHARS = 17

/** Splits a node name over at most two lines so it fits inside its box. */
function wrapLabel(label: string): string[] {
  const lines = ['']
  for (const word of label.split(' ')) {
    const current = lines[lines.length - 1]!
    if (current && `${current} ${word}`.length > LINE_CHARS) lines.push(word)
    else lines[lines.length - 1] = current ? `${current} ${word}` : word
  }
  return lines
}

const truncate = (text: string, max: number) =>
  text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text

type Point = { cx: number; cy: number }

/** Curve between two nodes, and the place where its label has room. */
function edgeGeometry(source: Point, target: Point, labelWidth: number) {
  const isVertical = Math.abs(target.cx - source.cx) < 40
  if (isVertical) {
    const direction = target.cy >= source.cy ? 1 : -1
    const startY = source.cy + (direction * NODE_HEIGHT) / 2
    const endY = target.cy - (direction * NODE_HEIGHT) / 2
    const midY = (startY + endY) / 2
    return {
      path: `M ${source.cx} ${startY} C ${source.cx} ${midY}, ${target.cx} ${midY}, ${target.cx} ${endY}`,
      labelX: source.cx,
      labelY: midY
    }
  }
  const direction = target.cx >= source.cx ? 1 : -1
  const startX = source.cx + (direction * NODE_WIDTH) / 2
  const endX = target.cx - (direction * NODE_WIDTH) / 2
  const midX = (startX + endX) / 2
  const isLevel = Math.abs(target.cy - source.cy) < 20
  const fitsOnLine = isLevel && labelWidth + 12 <= Math.abs(endX - startX)
  return {
    path: `M ${startX} ${source.cy} C ${midX} ${source.cy}, ${midX} ${target.cy}, ${endX} ${target.cy}`,
    // Labels on a level line leave room for the arrowhead, and move above the
    // boxes when the gap is too narrow for them.
    labelX: fitsOnLine ? midX - direction * 5 : midX,
    labelY:
      isLevel && !fitsOnLine ? source.cy - NODE_HEIGHT / 2 - 18 : (source.cy + target.cy) / 2
  }
}

export function FlowCanvas({
  activeArch,
  selectedNodeId,
  hoveredNodeId,
  setSelectedNodeId,
  setHoveredNodeId,
  simulateFlow,
  isTraceMode,
  activeStep,
  currentTraceStep,
  isAutoPlayingTrace,
  onPrevStep,
  onNextStep,
  onTogglePlay
}: FlowCanvasProps) {
  const scrollerRef = useRef<HTMLDivElement>(null)

  // On narrow screens the diagram scrolls sideways, so follow the selection.
  useEffect(() => {
    const scroller = scrollerRef.current
    const node = activeArch.nodes.find((item) => item.id === selectedNodeId)
    if (!scroller || !node) return
    scroller.scrollTo({
      left: (node.x / 100) * scroller.scrollWidth - scroller.clientWidth / 2
    })
  }, [activeArch, selectedNodeId])

  return (
    <div>
      {isTraceMode && activeStep && (
        <TraceController
          activeStep={activeStep}
          totalSteps={activeArch.traceSteps.length}
          currentTraceStep={currentTraceStep}
          isAutoPlayingTrace={isAutoPlayingTrace}
          onPrevStep={onPrevStep}
          onNextStep={onNextStep}
          onTogglePlay={onTogglePlay}
        />
      )}

      <div className="px-5 pt-4 lg:hidden">
        <div role="group" aria-label="Components" className={pillRowClass}>
          {activeArch.nodes.map((node) => (
            <button
              key={node.id}
              type="button"
              aria-pressed={node.id === selectedNodeId}
              onClick={() => setSelectedNodeId(node.id)}
              className={pillClass(node.id === selectedNodeId)}
            >
              {node.label}
            </button>
          ))}
        </div>
      </div>

      <div ref={scrollerRef} className="overflow-x-auto">
        <div className="min-w-[860px] p-4 select-none sm:p-6">
          <svg
            id="architecture-svg-canvas"
            viewBox="0 30 1000 420"
            role="group"
            aria-label={`${activeArch.title} diagram`}
            className="mx-auto h-auto max-h-[70vh] w-full"
          >
            <defs>
              <marker
                id="arrowhead"
                markerWidth="8"
                markerHeight="6"
                refX="7"
                refY="3"
                orient="auto"
                markerUnits="userSpaceOnUse"
              >
                <polygon points="0 0, 8 3, 0 6" className="fill-muted-foreground" />
              </marker>
              <marker
                id="arrowhead-active"
                markerWidth="10"
                markerHeight="8"
                refX="9"
                refY="4"
                orient="auto"
                markerUnits="userSpaceOnUse"
              >
                <polygon points="0 0, 10 4, 0 8" className="fill-primary" />
              </marker>
            </defs>

            {activeArch.edges.map((edge) => {
              const source = activeArch.nodes.find((node) => node.id === edge.from)
              const target = activeArch.nodes.find((node) => node.id === edge.to)
              if (!source || !target) return null

              const isTraced =
                isTraceMode &&
                activeStep !== null &&
                ((activeStep.fromNodeId === source.id && activeStep.activeNodeId === target.id) ||
                  (activeStep.activeNodeId === source.id && activeStep.toNodeId === target.id))
              const isHighlighted =
                isTraced ||
                [source.id, target.id].includes(selectedNodeId) ||
                (hoveredNodeId !== null && [source.id, target.id].includes(hoveredNodeId))

              const labelWidth = edge.label ? edge.label.length * 6.2 + 13 : 0
              const { path, labelX, labelY } = edgeGeometry(
                getNodePos(source),
                getNodePos(target),
                labelWidth
              )

              return (
                <g key={`${edge.from}-${edge.to}`}>
                  <path
                    d={path}
                    fill="none"
                    strokeWidth={isHighlighted ? 2 : 1.5}
                    className={isHighlighted ? 'stroke-primary' : 'stroke-input'}
                    markerEnd={isHighlighted ? 'url(#arrowhead-active)' : 'url(#arrowhead)'}
                  />
                  {simulateFlow && (
                    <path
                      d={path}
                      fill="none"
                      strokeWidth={isTraced ? 4 : 3}
                      strokeLinecap="round"
                      strokeDasharray="1 19"
                      className="stroke-primary"
                      style={{ animation: `dash ${isTraced ? 1 : 1.8}s linear infinite` }}
                    />
                  )}
                  {edge.label && (
                    <g transform={`translate(${labelX}, ${labelY})`}>
                      <rect
                        x={-labelWidth / 2}
                        y="-11"
                        width={labelWidth}
                        height="22"
                        rx="11"
                        className={isTraced ? 'fill-primary' : 'fill-muted'}
                      />
                      <text
                        y="4"
                        textAnchor="middle"
                        fontSize="12"
                        className={cn(
                          'font-medium',
                          isTraced ? 'fill-primary-foreground' : 'fill-muted-foreground'
                        )}
                      >
                        {edge.label}
                      </text>
                    </g>
                  )}
                </g>
              )
            })}

            {activeArch.nodes.map((node) => {
              const { cx, cy } = getNodePos(node)
              const isActive = node.id === selectedNodeId
              const left = cx - NODE_WIDTH / 2
              const top = cy - NODE_HEIGHT / 2
              const lines = wrapLabel(node.label)

              return (
                <g
                  key={node.id}
                  role="button"
                  tabIndex={0}
                  aria-label={node.label}
                  aria-pressed={isActive}
                  onClick={() => setSelectedNodeId(node.id)}
                  onKeyDown={(event) => {
                    if (event.key !== 'Enter' && event.key !== ' ') return
                    event.preventDefault()
                    setSelectedNodeId(node.id)
                  }}
                  onMouseEnter={() => setHoveredNodeId(node.id)}
                  onMouseLeave={() => setHoveredNodeId(null)}
                  className="cursor-pointer"
                >
                  <title>{`${node.label}: ${node.category}, ${node.protocol}`}</title>
                  <rect
                    x={left}
                    y={top}
                    width={NODE_WIDTH}
                    height={NODE_HEIGHT}
                    rx="14"
                    strokeWidth={isActive ? 2 : 1}
                    className={cn(
                      'fill-background transition-colors',
                      isActive
                        ? 'stroke-primary'
                        : node.id === hoveredNodeId
                          ? 'stroke-foreground'
                          : 'stroke-input'
                    )}
                  />
                  <text x={left + 14} y={top + 24} fontSize="12" className="fill-primary font-medium">
                    {node.category}
                  </text>
                  <text fontSize="14" className="fill-foreground font-semibold">
                    {lines.map((line, index) => (
                      <tspan key={line} x={left + 14} y={top + (lines.length > 1 ? 43 : 50) + index * 17}>
                        {line}
                      </tspan>
                    ))}
                  </text>
                  <text x={left + 14} y={top + 79} fontSize="12" className="fill-muted-foreground">
                    {truncate(node.protocol, 21)}
                  </text>
                </g>
              )
            })}
          </svg>
        </div>
      </div>
    </div>
  )
}
