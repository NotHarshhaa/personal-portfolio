import { ArrowUpRight } from 'lucide-react'
import { Section } from '@/components/section'
import { data } from '@/constants'
import { LINK_DESCRIPTIONS } from '@/data/personal'

const PRIMARY = ['GitHub', 'LinkedIn', 'Blog', 'Telegram', 'Resume']

export function ConnectSection() {
  const links = data.links.filter((link) => PRIMARY.includes(link.title))

  return (
    <Section id="elsewhere" title="Find me elsewhere">
      <ul className="tone-cycle grid grid-cols-2 gap-2 lg:grid-cols-5">
        {links.map(({ title, url, icon: Icon }) => (
          <li key={title} className="overflow-hidden max-lg:last:odd:col-span-2">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="state-layer group flex h-full flex-col p-5"
            >
              <span className="mb-6 flex items-start justify-between">
                <span className="morph grid size-14 place-items-center bg-primary text-primary-foreground group-hover:[--shape:var(--shape-sunny)]">
                  <Icon className="size-6" />
                </span>
                <ArrowUpRight aria-hidden className="size-5 text-muted-foreground" />
              </span>
              <span className="font-heading text-xl font-semibold">{title}</span>
              <span className="mt-0.5 leading-snug text-muted-foreground">
                {LINK_DESCRIPTIONS[title] ?? 'Open profile'}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}
