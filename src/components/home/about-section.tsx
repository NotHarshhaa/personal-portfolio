import { ChevronDown, Cpu, Layers, Network, Sparkles } from 'lucide-react'
import { Section, SectionLink, Tags } from '@/components/section'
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
      <div className="grid gap-2 lg:grid-cols-[minmax(0,1fr)_21rem]">
        <div className="rounded-2xl bg-card p-6 sm:p-8">
          <p className="font-heading text-2xl leading-snug font-medium text-pretty sm:text-3xl">
            {intro}
          </p>
          <details className="group mt-5">
            <summary className="inline-flex min-h-8 cursor-pointer list-none items-center gap-1.5 text-lg font-medium text-primary hover:underline [&::-webkit-details-marker]:hidden">
              <span className="group-open:hidden">Read my full profile</span>
              <span className="hidden group-open:inline">Show less</span>
              <ChevronDown aria-hidden className="size-4 group-open:rotate-180" />
            </summary>
            <div className="mt-4 max-w-prose space-y-3 text-lg leading-relaxed text-muted-foreground">
              {details.map((paragraph) => (
                <Paragraph key={paragraph.slice(0, 24)} text={paragraph} />
              ))}
            </div>
          </details>
        </div>

        <div className="rounded-2xl bg-primary-container p-6 text-primary-container-foreground sm:p-8">
          <p className="font-medium">Open-source impact</p>
          <p className="mt-2 font-heading text-6xl leading-none font-semibold">
            250K+
          </p>
          <p className="mt-3 text-muted-foreground">
            engineers reached through 40+ production blueprints, docs, and developer tooling.
          </p>
          {github && (
            <div className="mt-3">
              <SectionLink href={github.url} external>
                Explore the repositories
              </SectionLink>
            </div>
          )}
        </div>
      </div>

      <div className="tone-cycle mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {PILLARS.map((pillar) => {
          const Icon = PILLAR_ICONS[pillar.icon]
          return (
            <div key={pillar.id} className="flex flex-col p-6">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-2xl leading-tight font-semibold">{pillar.title}</h3>
                <Icon aria-hidden className="mt-1 size-6 shrink-0 text-primary" />
              </div>
              <p className="mt-1 font-medium text-primary">{pillar.kicker}</p>
              <p className="mt-3 mb-5 leading-relaxed text-muted-foreground">
                {pillar.description}
              </p>
              <Tags items={pillar.tags} className="mt-auto *:bg-background/60" />
            </div>
          )
        })}
      </div>
    </Section>
  )
}
