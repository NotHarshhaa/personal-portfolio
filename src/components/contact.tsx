import { ArrowUpRight, Clock as ClockIcon, Github, Linkedin, Mail, MapPin, Send } from 'lucide-react'
import { ContactForm } from '@/components/contact-form'
import { data } from '@/constants'
import { Card, IconTile, PageHeader } from './section'
import { Clock } from './ui/clock'
import { CopyButton } from './ui/copy-button'

const ICONS: Record<string, typeof Mail> = {
  Email: Mail,
  GitHub: Github,
  LinkedIn: Linkedin,
  Telegram: Send
}

const EMAIL = 'harshhaa03@gmail.com'

export function Contact() {
  const links = data.links
    .filter((link) => link.title in ICONS)
    .sort((a, b) => Number(b.title === 'Email') - Number(a.title === 'Email'))

  return (
    <>
      <PageHeader title="Let’s build reliable AI systems">
        Open to AI Engineer, AI DevOps and MLOps roles, and to collaborations on AI agents, MCP
        and production RAG.
      </PageHeader>

      <div className="mt-8 grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <Card className="p-5 sm:p-7 lg:order-first">
          <h2 className="mb-5 text-xl font-semibold">Send a message</h2>
          <ContactForm />
        </Card>

        <div className="space-y-4 max-lg:order-first">
          <Card className="overflow-hidden">
            <h2 className="sr-only">Contact details</h2>
            <ul className="divide-y divide-border">
              {links.map((link) => {
                const isEmail = link.title === 'Email'
                return (
                  <li key={link.title} className="flex items-center">
                    <a
                      href={link.url}
                      target={isEmail ? undefined : '_blank'}
                      rel={isEmail ? undefined : 'noopener noreferrer'}
                      className="group flex min-w-0 flex-1 items-center gap-4 p-4 transition-colors hover:bg-muted focus-visible:-outline-offset-2"
                    >
                      <IconTile icon={ICONS[link.title]!} />
                      <span className="min-w-0 flex-1 truncate font-medium">
                        {isEmail ? EMAIL : link.title}
                      </span>
                      {!isEmail && (
                        <ArrowUpRight
                          aria-hidden
                          className="size-4 text-muted-foreground group-hover:text-primary"
                        />
                      )}
                    </a>
                    {isEmail && <CopyButton text={EMAIL} label="Copy email" className="mr-2" />}
                  </li>
                )
              })}
            </ul>
          </Card>
          <Card className="space-y-2 p-5 text-muted-foreground">
            <p className="flex items-center gap-3">
              <MapPin aria-hidden className="size-4.5 shrink-0 text-primary" />
              Hyderabad, India
            </p>
            <p className="flex items-center gap-3">
              <ClockIcon aria-hidden className="size-4.5 shrink-0 text-primary" />
              <span>
                <Clock className="tabular-nums" /> IST, replies within 24 hours
              </span>
            </p>
          </Card>
        </div>
      </div>
    </>
  )
}
