import type { ArchitectureNode } from '@/data/architectures'

/** Node coordinates are percentages of a 1000 × 480 canvas. */
export function getNodePos(node: ArchitectureNode) {
  return { cx: node.x * 10, cy: node.y * 4.8 }
}
