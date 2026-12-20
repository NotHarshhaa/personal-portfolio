import {
  Activity,
  ArrowUpRight,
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
import { IconTile, Section } from '@/components/section'
import { Carousel } from '@/components/ui/carousel'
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
      <Carousel label="Learning resources">
        {LEARNING_HUB.map((item) => (
          <li key={item.title} className="w-[78%] shrink-0 snap-start overflow-hidden sm:w-72">
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="state-layer group flex h-full min-h-72 flex-col rounded-2xl p-6 focus-visible:-outline-offset-4"
            >
              <span className="mb-auto flex items-start justify-between">
                <IconTile
                  icon={icons[item.title] ?? BookOpen}
                  className="size-20 bg-primary text-primary-foreground *:size-8"
                />
                <ArrowUpRight aria-hidden className="size-5 text-muted-foreground" />
              </span>
              <span className="mt-8 font-heading text-title-lg font-semibold">{item.title}</span>
              <span className="mt-1 text-muted-foreground">{item.description}</span>
            </a>
          </li>
        ))}
      </Carousel>
    </Section>
  )
}
