import { Check, Compass } from 'lucide-react'
import { IconTile, Section, Tags } from '@/components/section'
import { CURRENT_FOCUS, EXPERTISE } from '@/data/skills'

export function FocusSection() {
  return (
    <div className="grid gap-14 lg:grid-cols-2 lg:gap-6">
      <div className="flex flex-col *:flex *:flex-1 *:flex-col">
        <Section id="current-focus" title="Current focus">
          <div className="flex flex-1 flex-col gap-6 rounded-2xl bg-card p-6 sm:p-7">
            <p className="text-lg text-muted-foreground">
              A rolling snapshot of what I&apos;m building, breaking, and learning right now,
              across platform, infrastructure, and applied AI.
            </p>
            <Tags items={CURRENT_FOCUS} />
            <div className="mt-auto flex gap-4 rounded-3xl bg-tertiary-container p-5 text-tertiary-container-foreground">
              <IconTile icon={Compass} />
              <div>
                <p className="font-medium">North star</p>
                <p className="text-muted-foreground">
                  Make AI agents as safe, observable and reliable as any other production
                  service.
                </p>
              </div>
            </div>
          </div>
        </Section>
      </div>

      <div className="flex flex-col *:flex *:flex-1 *:flex-col">
        <Section id="expertise" title="Areas of expertise">
          <ul className="group-list flex-1 sm:grid-cols-2">
              {EXPERTISE.map((item) => (
                <li key={item} className="flex items-center gap-3 px-5 py-3.5 font-medium">
                  <Check aria-hidden className="size-4 shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
        </Section>
      </div>
    </div>
  )
}
