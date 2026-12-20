'use client'

import type { ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import { Link } from 'next-view-transitions'
import { ArrowUp, Mail } from 'lucide-react'
import { data, navLinks } from '@/constants'
import { CV_URL, RESUMES, resumePdfUrl } from '@/data/personal'
import { ShapeCluster } from './section'
import { TelemetryWidget } from './telemetry-widget'
import { Button } from './ui/button'
import { Clock } from './ui/clock'

const FACTS: { label: string; value: ReactNode }[] = [
  { label: 'Availability', value: 'Open to AI roles' },
  { label: 'Response time', value: 'Under 24 hours' },
  { label: 'Based in', value: 'Hyderabad, India' },
  {
    label: 'Local time',
    value: (
      <>
        <Clock className="tabular-nums" /> IST
      </>
    )
  }
]

const linkClass =
  'inline-flex min-h-9 items-center text-muted-foreground hover:text-foreground hover:underline'

const isMail = (url: string) => url.startsWith('mailto:')

export function Footer() {
  const pathname = usePathname()

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  return (
    <footer className="site-shell mt-14 pb-44 sm:mt-20 lg:pb-24">
      {/* The contact page already says all of this. */}
      {pathname !== '/contact' && (
        <section className="panel reveal relative isolate grid overflow-hidden gap-10 rounded-3xl p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-end lg:gap-14 lg:p-12">
          <ShapeCluster className="-top-24 -right-20 -z-10 max-lg:opacity-40" />
          <div>
            <h2 className="text-3xl leading-[1.08] font-bold sm:text-5xl">
              Hiring an AI engineer, or shipping an agent to production?
            </h2>
            <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
              I build tool-enabled AI agents, secure MCP platforms, production RAG and MLOps
              tooling on AWS and Kubernetes. Open to AI Engineer, AI DevOps and MLOps roles.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <a href="mailto:harshhaa03@gmail.com">
                  <Mail />
                  Email me
                </a>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/contact">Start a conversation</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={CV_URL} target="_blank" rel="noopener noreferrer">
                  View CV
                </a>
              </Button>
            </div>
          </div>
          <dl className="group-list grid-cols-2">
            {FACTS.map((fact) => (
              <div key={fact.label} className="px-4 py-3.5">
                <dt className="text-sm text-muted-foreground">{fact.label}</dt>
                <dd className="font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-[1fr_1fr_2fr]">
        <FooterColumn title="Pages">
          {navLinks.map((link) => (
            <li key={link.label}>
              {link.external ? (
                <a href={link.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {link.title}
                </a>
              ) : (
                <Link href={link.url} className={linkClass}>
                  {link.title}
                </Link>
              )}
            </li>
          ))}
        </FooterColumn>
        <FooterColumn title="Resumes">
          {RESUMES.map((resume) => (
            <li key={resume.id}>
              <a
                href={resumePdfUrl(resume)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Download ${resume.label} resume (PDF)`}
                className={linkClass}
              >
                {resume.label}
              </a>
            </li>
          ))}
          <li>
            <a href={CV_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
              Interactive CV
            </a>
          </li>
        </FooterColumn>
        <FooterColumn
          title="Elsewhere"
          className="max-sm:col-span-2"
          listClassName="grid grid-cols-2 gap-x-6"
        >
          {data.links.map(({ title, url, icon: Icon }) => (
            <li key={title}>
              <a
                href={url}
                target={isMail(url) ? undefined : '_blank'}
                rel={isMail(url) ? undefined : 'noopener noreferrer'}
                className={linkClass}
              >
                <Icon className="mr-2.5 size-4 shrink-0" />
                {title}
              </a>
            </li>
          ))}
        </FooterColumn>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-border pt-4 text-sm text-muted-foreground">
        <p suppressHydrationWarning>© {new Date().getFullYear()} Harshhaa Vardhan Reddy</p>
        <p>Built with Next.js 16, hosted on Vercel</p>
        <TelemetryWidget />
        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex min-h-9 items-center gap-1.5 hover:text-foreground"
        >
          Back to top
          <ArrowUp aria-hidden className="size-4" />
        </button>
      </div>
    </footer>
  )
}

function FooterColumn({
  title,
  className,
  listClassName,
  children
}: {
  title: string
  className?: string
  listClassName?: string
  children: ReactNode
}) {
  return (
    <div className={className}>
      <h2 className="mb-1 font-sans font-semibold tracking-normal">{title}</h2>
      <ul className={listClassName}>{children}</ul>
    </div>
  )
}
