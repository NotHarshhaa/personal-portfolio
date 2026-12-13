'use client'

import { ArrowLeft, ArrowRight, Check, Copy } from 'lucide-react'
import {
  generateMermaidDiagram,
  type ArchitectureNode,
  type ArchitectureSystem
} from '@/data/architectures'
import { cn } from '@/lib/utils'
import { Tags } from '../section'

export type InspectorTab = 'specs' | 'code' | 'mermaid'

interface NodeInspectorProps {
  activeNode: ArchitectureNode
  activeArch: ArchitectureSystem
  upstreamNodes: ArchitectureNode[]
  downstreamNodes: ArchitectureNode[]
  onSelectNode: (nodeId: string) => void
  inspectorTab: InspectorTab
  setInspectorTab: (tab: InspectorTab) => void
  copiedCode: boolean
  copiedMermaid: boolean
  onCopyCode: () => void
  onCopyMermaid: () => void
}

const TABS: { id: InspectorTab; label: string }[] = [
  { id: 'specs', label: 'Details' },
  { id: 'code', label: 'Manifest' },
  { id: 'mermaid', label: 'Mermaid' }
]

export function NodeInspector({
  activeNode,
  activeArch,
  upstreamNodes,
  downstreamNodes,
  onSelectNode,
  inspectorTab,
  setInspectorTab,
  copiedCode,
  copiedMermaid,
  onCopyCode,
  onCopyMermaid
}: NodeInspectorProps) {
  const specs = [
    { label: 'Layer', value: activeNode.specs.layer },
    { label: 'Scaling and runtime', value: activeNode.specs.scaling },
    { label: 'Security and access', value: activeNode.specs.security },
    { label: 'Observability', value: activeNode.specs.observability }
  ]

  return (
    <div className="p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
        <div>
          <h3 className="text-lg font-semibold">{activeNode.label}</h3>
          <p className="text-sm text-muted-foreground">
            {activeNode.category} layer · {activeNode.protocol}
          </p>
        </div>
        <div
          role="group"
          aria-label="Component view"
          className="inline-flex rounded-full bg-muted p-1"
        >
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={inspectorTab === tab.id}
              onClick={() => setInspectorTab(tab.id)}
              className={cn(
                'h-9 rounded-full px-4 text-sm font-medium transition-colors',
                inspectorTab === tab.id
                  ? 'bg-tonal text-tonal-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-4 max-w-3xl leading-relaxed">{activeNode.description}</p>

      <div className="mt-5">
        {inspectorTab === 'specs' && (
          <>
            <Tags items={activeNode.tech} />
            <dl className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {specs.map((spec) => (
                <div key={spec.label}>
                  <dt className="text-sm text-muted-foreground">{spec.label}</dt>
                  <dd className="font-medium break-words">{spec.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-4 empty:hidden">
              <Neighbours label="Receives from" nodes={upstreamNodes} onSelect={onSelectNode} back />
              <Neighbours label="Sends to" nodes={downstreamNodes} onSelect={onSelectNode} />
            </div>
          </>
        )}
        {inspectorTab === 'code' &&
          (activeNode.codeSnippet ? (
            <CodeBlock
              title={activeNode.codeSnippet.filename}
              code={activeNode.codeSnippet.code}
              copied={copiedCode}
              onCopy={onCopyCode}
            />
          ) : (
            <p className="text-muted-foreground">This component has no manifest.</p>
          ))}
        {inspectorTab === 'mermaid' && (
          <CodeBlock
            title={`${activeArch.title} (Mermaid flowchart)`}
            code={generateMermaidDiagram(activeArch)}
            copied={copiedMermaid}
            onCopy={onCopyMermaid}
          />
        )}
      </div>
    </div>
  )
}

function Neighbours({
  label,
  nodes,
  onSelect,
  back
}: {
  label: string
  nodes: ArchitectureNode[]
  onSelect: (nodeId: string) => void
  back?: boolean
}) {
  if (nodes.length === 0) return null
  return (
    <div>
      <p className="mb-2 text-sm text-muted-foreground">{label}</p>
      <div className="flex flex-wrap gap-2">
        {nodes.map((node) => (
          <button
            key={node.id}
            type="button"
            onClick={() => onSelect(node.id)}
            className="inline-flex min-h-9 items-center gap-2 rounded-full border border-border px-3.5 text-sm font-medium hover:border-primary hover:text-primary"
          >
            {back && <ArrowLeft aria-hidden className="size-3.5" />}
            {node.label}
            {!back && <ArrowRight aria-hidden className="size-3.5" />}
          </button>
        ))}
      </div>
    </div>
  )
}

function CodeBlock({
  title,
  code,
  copied,
  onCopy
}: {
  title: string
  code: string
  copied: boolean
  onCopy: () => void
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-background">
      <div className="flex items-center justify-between gap-3 border-b border-border py-1.5 pr-1.5 pl-4">
        <span className="truncate text-sm font-medium">{title}</span>
        <button
          type="button"
          onClick={onCopy}
          className="inline-flex h-9 shrink-0 items-center gap-2 rounded-xl px-3 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          {copied ? <Check className="size-4 text-primary" /> : <Copy className="size-4" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      {/* Focusable so the code can be scrolled with the keyboard. */}
      <pre
        tabIndex={0}
        aria-label={title}
        className="max-h-96 overflow-auto p-4 text-sm leading-relaxed focus-visible:-outline-offset-2"
      >
        <code>{code}</code>
      </pre>
    </div>
  )
}
