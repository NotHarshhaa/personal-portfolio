import { LinkCard, Section } from '@/components/section'
import { data } from '@/constants'
import { LINK_DESCRIPTIONS } from '@/data/personal'

const PRIMARY = ['GitHub', 'LinkedIn', 'Blog', 'Telegram', 'Resume']

export function ConnectSection() {
  const links = data.links.filter((link) => PRIMARY.includes(link.title))

  return (
    <Section id="elsewhere" title="Find me elsewhere">
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
        {links.map((link, index) => (
          <li
            key={link.title}
            className={
              index < 3 ? 'lg:col-span-2' : 'last:sm:col-span-2 lg:col-span-3 last:lg:col-span-3'
            }
          >
            <LinkCard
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
