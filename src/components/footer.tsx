'use client'

import { Link } from 'next-view-transitions'
import { ArrowUp, ArrowUpRight, ChevronRight, Download, Mail, MapPin } from 'lucide-react'
import { navLinks, data } from '@/constants'
import { Frame, CornerBadge } from './frame'
import { Clock } from './ui/clock'
import { RotatingText } from './ui/rotating-text'
import { StripedDivider } from './striped-divider'
import { TelemetryWidget } from './telemetry-widget'
import { CV_URL, RESUMES, resumePdfUrl } from '@/data/personal'

const footerStatusLines = [
  'Open to AI Engineer, AI DevOps & MLOps roles — let\u2019s talk.',
  'Building AI agents, MCP platforms & production RAG.',
  'GenAI \u00b7 AI DevOps \u00b7 MLOps.',
  'Thanks for scrolling this far.'
]

const footerSections = [
  { id: 'sitemap', label: 'Sitemap' },
  { id: 'resumes', label: 'Resumes' },
  { id: 'elsewhere', label: 'Elsewhere' },
  { id: 'system', label: 'System' }
] as const

export function Footer() {
  const year = new Date().getFullYear()

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  return (
    <footer className="mt-auto w-full pt-6 pb-2 sm:pt-14">
      <StripedDivider className="mb-3 sm:mb-4" />

      <Frame className="overflow-hidden">
        {/* Contact CTA */}
        <div className="grid gap-4 p-4 sm:gap-6 sm:p-6 lg:grid-cols-[1.45fr_1fr] lg:items-end lg:gap-10 lg:p-7">
          <div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-3xs tracking-[0.18em] uppercase">
              <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                <span aria-hidden className="size-1.5 bg-signal" />
                contact.channel
              </span>
              <span className="hidden text-muted-foreground/40 sm:inline">/</span>
              <span className="inline-flex items-center gap-1.5 text-success">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-75" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-success" />
                </span>
                open to work
              </span>
            </div>

            <h2 className="mt-2.5 max-w-xl font-heading text-xl font-medium sm:mt-3 tracking-tight text-balance sm:text-3xl lg:text-[2.15rem] lg:leading-[1.15]">
              Hiring an AI engineer — or shipping an agent to production?
            </h2>
            <p className="mt-2 max-w-lg text-xs leading-relaxed text-muted-foreground sm:text-sm">
              I build tool-enabled AI agents, secure MCP platforms, production RAG and
              MLOps tooling on AWS and Kubernetes. Open to AI Engineer, AI DevOps and
              MLOps roles.
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-2 sm:mt-4">
              <a
                href="mailto:harshhaa03@gmail.com"
                className="group inline-flex items-center gap-2 bg-foreground px-3.5 py-2 font-mono text-2xs font-semibold tracking-[0.12em] text-background uppercase transition-opacity hover:opacity-90"
              >
                <Mail className="size-3.5" />
                Email me
                <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 border border-border bg-background px-3.5 py-2 font-mono text-2xs font-semibold tracking-[0.12em] text-foreground uppercase transition-colors hover:border-foreground/40 hover:bg-muted/40"
              >
                Start a conversation
                <ChevronRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <a
                href={CV_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 px-1.5 py-2 font-mono text-2xs font-semibold tracking-[0.12em] text-muted-foreground uppercase transition-colors hover:text-foreground"
              >
                View CV
                <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-px self-stretch border border-border bg-border">
            <div className="bg-background p-3">
              <p className="font-mono text-4xs tracking-[0.16em] text-muted-foreground/70 uppercase">
                Local time
              </p>
              <p className="mt-1 flex items-baseline gap-1.5 font-mono text-sm font-semibold tabular-nums">
                <Clock />
                <span className="text-4xs font-normal tracking-[0.12em] text-muted-foreground/60 uppercase">
                  IST
                </span>
              </p>
            </div>
            <div className="bg-background p-3">
              <p className="font-mono text-4xs tracking-[0.16em] text-muted-foreground/70 uppercase">
                Base
              </p>
              <p className="mt-1 flex items-center gap-1.5 font-mono text-sm font-semibold">
                <MapPin className="size-3 text-muted-foreground/70" />
                HYD, IN
              </p>
            </div>
            <div className="bg-background p-3">
              <p className="font-mono text-4xs tracking-[0.16em] text-muted-foreground/70 uppercase">
                Availability
              </p>
              <p className="mt-1 flex items-center gap-1.5 font-mono text-2xs font-semibold tracking-wide text-success uppercase">
                <span className="size-1.5 rounded-full bg-success" />
                Open to AI roles
              </p>
            </div>
            <div className="bg-background p-3">
              <p className="font-mono text-4xs tracking-[0.16em] text-muted-foreground/70 uppercase">
                Response
              </p>
              <p className="mt-1 font-mono text-sm font-semibold tabular-nums">
                &lt; 24h
              </p>
            </div>
          </div>
        </div>

        {/* Directory */}
        <div className="grid grid-cols-2 gap-px border-t border-border bg-border lg:grid-cols-4">
          <div className="col-span-2 bg-background px-4 py-3 sm:col-span-1 sm:px-6 sm:py-4">
            <p className="font-mono text-3xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
              {footerSections[0].label}
            </p>
            <ul className="mt-2.5 grid grid-cols-3 gap-x-3 gap-y-2 sm:mt-3 sm:grid-cols-2 sm:gap-x-4">
              {navLinks.map((link, index) => (
                <li key={link.label}>
                  {link.external ? (
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <span className="font-mono text-4xs text-muted-foreground/50 tabular-nums">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      {link.title}
                    </a>
                  ) : (
                    <Link
                      href={link.url}
                      className="group inline-flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <span className="font-mono text-4xs text-muted-foreground/50 tabular-nums">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      {link.title}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 bg-background px-4 py-3 sm:px-6 sm:py-4">
            <p className="font-mono text-3xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
              {footerSections[1].label}
            </p>
            <ul className="mt-2.5 space-y-2 sm:mt-3">
              {RESUMES.map((r) => (
                <li key={r.id}>
                  <a
                    href={resumePdfUrl(r)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground"
                    aria-label={`Download ${r.label} resume (PDF)`}
                  >
                    <Download className="size-3 shrink-0 text-muted-foreground/60 transition-colors group-hover:text-foreground" />
                    {r.label}
                    <span className="hidden font-mono text-4xs text-muted-foreground/50 uppercase sm:inline">pdf</span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={CV_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground"
                >
                  <ArrowUpRight className="size-3 shrink-0 text-muted-foreground/60 transition-colors group-hover:text-foreground" />
                  Interactive CV
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-2 min-w-0 bg-background px-4 py-3 max-sm:order-last sm:col-span-1 sm:px-6 sm:py-4">
            <p className="font-mono text-3xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
              {footerSections[2].label}
            </p>
            <ul className="mt-2.5 grid grid-cols-3 gap-x-3 gap-y-2 sm:mt-3 sm:grid-cols-2 sm:gap-x-4">
              {data.links.map(({ title, url, icon: Icon }) => (
                <li key={title}>
                  <a
                    href={url}
                    target={url.startsWith('mailto:') ? undefined : '_blank'}
                    rel={url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                    className="group inline-flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <Icon className="size-3 shrink-0 text-muted-foreground/60 transition-colors group-hover:text-foreground" />
                    {title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 bg-background px-4 py-3 sm:px-6 sm:py-4">
            <p className="font-mono text-3xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
              {footerSections[3].label}
            </p>
            <div className="mt-2.5 grid gap-2 sm:mt-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-3xs tracking-[0.12em] text-muted-foreground/70 uppercase">
                  Status
                </span>
                <TelemetryWidget variant="header" />
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-border/60 pt-2">
                <span className="font-mono text-3xs tracking-[0.12em] text-muted-foreground/70 uppercase">
                  Region
                </span>
                <span className="font-mono text-2xs font-semibold text-foreground">BOM1</span>
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-border/60 pt-2">
                <span className="font-mono text-3xs tracking-[0.12em] text-muted-foreground/70 uppercase">
                  Runtime
                </span>
                <span className="font-mono text-2xs font-semibold text-foreground">
                  Next.js 16
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-border/60 pt-2">
                <span className="font-mono text-3xs tracking-[0.12em] text-muted-foreground/70 uppercase">
                  Hosting
                </span>
                <span className="font-mono text-2xs font-semibold text-foreground">
                  Vercel Edge
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Status ticker */}
        <div className="flex items-center gap-3 border-t border-border px-4 py-2 sm:px-6">
          <CornerBadge className="hidden shrink-0 sm:inline-flex">Status</CornerBadge>
          <RotatingText
            texts={footerStatusLines}
            align="left"
            className="text-muted-foreground"
          />
        </div>

        {/* Baseline */}
        <div className="flex flex-col gap-1.5 border-t border-border bg-muted/10 px-4 py-2.5 font-mono sm:gap-2 sm:py-3 text-3xs tracking-[0.1em] text-muted-foreground/80 uppercase sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p suppressHydrationWarning>
            © {year} Harshhaa Vardhan Reddy
            <span className="mx-2 text-border">·</span>
            <span className="text-muted-foreground/60">AI Engineer · Hyderabad, India</span>
          </p>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <Clock />
              <span className="text-muted-foreground/50">HYD</span>
            </span>
            <span className="text-border">·</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="group inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
            >
              Back to top
              <ArrowUp className="size-3 transition-transform group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </Frame>
    </footer>
  )
}
