import {
  Activity,
  BookOpen,
  Bot,
  Boxes,
  Cloud,
  Container,
  Cpu,
  FolderGit2,
  Github,
  Plug,
  Sparkles,
  SquareTerminal,
} from 'lucide-react'
import { LinkRow, Section } from '@/components/section'
import { LEARNING_HUB } from '@/data/resources'

const icons: Record<string, typeof BookOpen> = {
  'Docs Portal': BookOpen,
  'Projects Hub': FolderGit2,
  'Kubernetes Learning': Boxes,
  'Docker to Kubernetes': Container,
  'MLOps Generator': Cpu,
  'DevOps Generator': SquareTerminal,
  'AWS Infra Generator': Cloud,
  'Monitoring in a Box': Activity,
  'AI Platform Engineering': Sparkles,
  'Agentic AI': Bot,
  'MCP Learning': Plug,
  'Repositories Hub': Github,
}

export function LearningHub() {
  return (
    <Section
      id="learning-hub"
      title="Learning hub"
      description={`${LEARNING_HUB.length} resources, free and open to everyone.`}
    >
      <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
        {LEARNING_HUB.map((item) => (
          <li key={item.title}>
            <LinkRow
              href={item.url}
              icon={icons[item.title] ?? BookOpen}
              title={item.title}
              description={item.description}
            />
          </li>
        ))}
      </ul>
    </Section>
  )
}
