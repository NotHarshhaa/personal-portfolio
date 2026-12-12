import { ChevronDown, Cpu, Layers, Network, Sparkles } from 'lucide-react'
import { Card, IconTile, Section, SectionLink, Tags } from '@/components/section'
import { data } from '@/constants'
import { PILLARS } from '@/data/personal'

const PILLAR_ICONS = { layers: Layers, cpu: Cpu, network: Network, sparkles: Sparkles } as const

/** Splits "Topic: details" so the topic can be emphasised. */
function Paragraph({ text }: { text: string }) {
  const at = text.indexOf(': ')
  if (at < 0 || at > 40) return <p>{text}</p>
  return (
    <p>
      <strong className="font-semibold text-foreground">{text.slice(0, at)}.</strong>{' '}
      {text.slice(at + 2)}
    </p>
  )
}

export function AboutSection() {
  const { about, links } = data
  const [intro, ...details] = about.description
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
  const github = links.find((link) => link.title === 'GitHub')

  return (
    <Section
      id="about"
      title="About"
      action={<SectionLink href="/career">See my career</SectionLink>}
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_19rem]">
        <Card className="p-5 sm:p-6">
          <p className="font-heading text-xl leading-snug font-medium text-pretty">{intro}</p>
          <details className="group mt-5">
            <summary className="inline-flex min-h-8 cursor-pointer list-none items-center gap-1.5 font-medium text-primary hover:underline [&::-webkit-details-marker]:hidden">
              <span className="group-open:hidden">Read my full profile</span>
              <span className="hidden group-open:inline">Show less</span>
              <ChevronDown aria-hidden className="size-4 group-open:rotate-180" />
            </summary>
            <div className="mt-4 max-w-prose space-y-3 leading-relaxed text-muted-foreground">
              {details.map((paragraph) => (
                <Paragraph key={paragraph.slice(0, 24)} text={paragraph} />
              ))}
            </div>
          </details>
        </Card>

        <Card className="p-5 sm:p-6">
          <p className="font-medium">Open-source impact</p>
          <p className="mt-2 font-heading text-4xl font-semibold text-primary">250K+</p>
          <p className="mt-1 text-muted-foreground">
            engineers reached through 40+ production blueprints, docs, and developer tooling.
          </p>
          {github && (
            <div className="mt-3">
              <SectionLink href={github.url} external>
                Explore the repositories
              </SectionLink>
            </div>
          )}
        </Card>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PILLARS.map((pillar) => (
          <Card key={pillar.id} className="flex flex-col p-5">
            <IconTile icon={PILLAR_ICONS[pillar.icon]} />
            <h3 className="mt-4 text-lg font-semibold">{pillar.title}</h3>
            <p className="text-sm font-medium text-primary">{pillar.kicker}</p>
            <p className="mt-2 mb-4 text-sm leading-relaxed text-muted-foreground">
              {pillar.description}
            </p>
            <Tags items={pillar.tags} className="mt-auto" />
          </Card>
        ))}
      </div>
    </Section>
  )
}
