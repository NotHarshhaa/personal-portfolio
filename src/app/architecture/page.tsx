import { Suspense } from 'react'
import { Metadata } from 'next'
import { Loader } from '@/components/_custom/loader'
import { ArchitectureStudio } from '@/components/architecture/architecture-studio'

export const metadata: Metadata = {
  title: 'Architecture Lab | HARSHHAA',
  description:
    'Interactive systems architecture lab featuring Enterprise GitOps IDPs, Agentic MCP platforms, Production LLMOps pipelines, and Cloud IaC topologies with live packet flow simulations and manifest inspectors.'
}

export default function ArchitecturePage() {
  return (
    <Suspense fallback={<Loader />}>
      <ArchitectureStudio />
    </Suspense>
  )
}
