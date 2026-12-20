'use client'

import { ArrowLeft, ArrowRight, Check, Copy } from 'lucide-react'
import {
  generateMermaidDiagram,
  type ArchitectureNode,
  type ArchitectureSystem
} from '@/data/architectures'
import { Tags } from '../section'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs'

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
    <Tabs
      value={inspectorTab}
      onValueChange={(tab) => setInspectorTab(tab as InspectorTab)}
      className="p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
        <div>
          <h3 className="text-lg font-semibold">{activeNode.label}</h3>
          <p className="text-sm text-muted-foreground">
            {activeNode.category} layer · {activeNode.protocol}
          </p>
        </div>
        <TabsList aria-label="Component view" className="max-sm:w-full">
          {TABS.map((tab) => (
            <TabsTrigger key={tab.id} value={tab.id}>
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>

      <p className="mt-4 max-w-3xl leading-relaxed">{activeNode.description}</p>

      <TabsContent value={inspectorTab} className="mt-5">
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
      </TabsContent>
    </Tabs>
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
            className="state-layer inline-flex min-h-8 items-center gap-2 rounded-lg border border-input px-3 text-label-lg font-medium"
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
          className="state-layer inline-flex h-9 shrink-0 items-center gap-2 rounded-full px-3 text-label-lg font-medium text-primary"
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
