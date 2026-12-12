import { LinkRow, Section } from '@/components/section'
import { data } from '@/constants'
import { LINK_DESCRIPTIONS } from '@/data/personal'

const PRIMARY = ['GitHub', 'LinkedIn', 'Blog', 'Telegram', 'Resume']

export function ConnectSection() {
  const links = data.links.filter((link) => PRIMARY.includes(link.title))

  return (
    <Section id="elsewhere" title="Find me elsewhere">
      <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
        {links.map((link) => (
          <li key={link.title}>
            <LinkRow
              href={link.url}
              icon={link.icon}
              title={link.title}
              description={LINK_DESCRIPTIONS[link.title] ?? 'Open profile'}
            />
          </li>
        ))}
      </ul>
    </Section>
  )
}
