'use client'

import { useState, useEffect } from 'react'
import { Link } from 'next-view-transitions'
import { ArrowUpRight, FileDown } from 'lucide-react'
import { Button } from './ui/button'
import { cn } from '@/lib/utils'
import {
  Frame,
  FrameBody,
  FrameHeader,
  CornerBadge,
  SectionTicks
} from './frame'
import { FlipWords } from './flip-words'
import { ViewsBadge } from './views-badge'
import { PipelineBanner } from './pipeline-banner'
import { Reveal } from './ui/reveal'
import { data } from '../constants'
import { IMPACT_STATS, LINK_DESCRIPTIONS } from '../data/personal'
import { IdentityCard } from './home/identity-card'

const SOCIALS = ['GitHub', 'LinkedIn', 'Blog']

const STAT_BORDER_CLASSES = [
  'border-r border-b border-border sm:border-b-0',
  'border-b border-border sm:border-r sm:border-b-0',
  'border-r border-border',
  '',
]

export function Hero() {
  const { avatar, about, links, specialties } = data

  const socials = links.filter((link) => SOCIALS.includes(link.title))
  const resume = links.find((link) => link.title === 'Resume')

  const [githubFollowers, setGithubFollowers] = useState<number>(3579)

  useEffect(() => {
    fetch('/api/github')
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (typeof payload?.user?.followers === 'number') {
          setGithubFollowers(payload.user.followers)
        }
      })
      .catch(() => {})
  }, [])

  const formattedFollowers =
    githubFollowers >= 1000
      ? `${(githubFollowers / 1000).toFixed(1)}k`
      : githubFollowers.toLocaleString()

  return (
    <section className="relative flex w-full flex-col gap-4 py-2 sm:gap-5 sm:py-6">
      {/* Blueprint banner strip, flush-connected to the hero frame below */}
      <div className="flex flex-col">
        <div className="bg-dot-grid border-border bg-background relative flex h-16 w-full shrink-0 items-center justify-center overflow-hidden border sm:h-28">
          <SectionTicks />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/20 via-transparent to-background/70"
          />
          <span className="absolute top-2 left-3 hidden font-mono text-4xs tracking-[0.16em] text-muted-foreground/35 uppercase sm:inline">
            sys / portfolio
          </span>
          <span className="absolute top-2 right-3 hidden font-mono text-4xs tracking-[0.16em] text-muted-foreground/35 uppercase sm:inline">
            rev 2026.10
          </span>
          <span
            aria-hidden
            className="font-mono absolute bottom-1.5 left-3 hidden text-3xs tracking-[0.14em] text-muted-foreground/40 sm:inline"
          >
            {'// harshhaa.pipeline'}
          </span>
          <span
            aria-hidden
            className="font-mono absolute right-3 bottom-1.5 hidden text-3xs tracking-[0.14em] text-muted-foreground/40 sm:inline"
          >
            status: operational
          </span>
          <PipelineBanner />
        </div>

        <Frame className="border-t-0">
          <FrameHeader label="Portfolio / Home">
            <ViewsBadge />
          </FrameHeader>

          <FrameBody className="p-0">
            <div className="grid lg:grid-cols-[1.45fr_0.55fr]">
              <Reveal className="p-4 sm:p-8 lg:p-10 xl:p-12">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span className="inline-flex items-center gap-1.5 border border-success/30 bg-success/5 px-2 py-1 font-mono text-4xs tracking-[0.16em] text-success uppercase">
                    <span className="relative flex size-1.5">
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-75" />
                      <span className="relative inline-flex size-1.5 rounded-full bg-success" />
                    </span>
                    available for work
                  </span>
                  <span className="font-mono text-4xs tracking-[0.16em] text-muted-foreground/60 uppercase">
                    Hyderabad, IN · UTC+5:30
                  </span>
                </div>

                <h1 className="font-heading mt-4 text-[clamp(2.5rem,7vw,5.25rem)] sm:mt-5 leading-[0.92] font-semibold tracking-[-0.045em]">
                  Hey, I&apos;m
                  <br />
                  <span className="text-signal">Harshhaa</span>
                  <span className="text-muted-foreground/30">.</span>
                </h1>

                <div className="mt-3 flex items-baseline gap-2 sm:mt-5">
                  <span className="font-mono text-sm text-muted-foreground/40">
                    /
                  </span>
                  <div className="font-heading text-xl font-medium tracking-tight text-muted-foreground sm:text-2xl">
                    <FlipWords words={about.roles ?? [about.role]} />
                  </div>
                </div>

                <p className="mt-3 max-w-2xl text-sm sm:mt-5 leading-relaxed text-muted-foreground sm:text-base">
                  {about.headline}
                </p>

                <ul className="mt-4 flex flex-wrap gap-1 sm:mt-5 sm:gap-1.5">
                  {specialties.map((item) => (
                    <li
                      key={item}
                      className="border border-border/80 px-1.5 py-0.5 font-mono text-4xs sm:px-2 sm:py-1 tracking-[0.1em] text-muted-foreground uppercase transition-colors hover:border-foreground/40 hover:text-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 grid grid-cols-2 items-center gap-2 sm:mt-7 sm:flex sm:flex-wrap sm:gap-3">
                  <Button asChild className="px-3 sm:px-6">
                    <Link href="/projects">
                      <span className="sm:hidden">View work</span>
                      <span className="hidden sm:inline">Explore the work</span>
                      <ArrowUpRight className="size-3.5" />
                    </Link>
                  </Button>
                  <Button variant="outline" asChild className="px-3 sm:px-6">
                    <Link href="/contact">
                      <span className="sm:hidden">Let&apos;s talk</span>
                      <span className="hidden sm:inline">Start a conversation</span>
                      <ArrowUpRight className="size-3.5" />
                    </Link>
                  </Button>

                  <div className="col-span-2 flex items-center gap-1.5 sm:col-span-1 sm:ml-1">
                    {socials.map((link) => {
                      const Icon = link.icon
                      if (link.title === 'GitHub') {
                        return (
                          <a
                            key={link.title}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`GitHub profile NotHarshhaa with ${githubFollowers.toLocaleString()} followers`}
                            title={`GitHub @NotHarshhaa — ${githubFollowers.toLocaleString()} followers`}
                            className="flex h-9 items-center gap-1.5 border border-border px-2.5 font-mono text-2xs text-muted-foreground transition-colors hover:border-foreground/40 hover:bg-muted/30 hover:text-foreground"
                          >
                            <Icon className="size-4 text-foreground" />
                            <span className="font-semibold text-foreground tabular-nums">
                              {formattedFollowers}
                            </span>
                            <span className="hidden text-4xs tracking-wide text-muted-foreground uppercase sm:inline">
                              followers
                            </span>
                          </a>
                        )
                      }

                      return (
                        <a
                          key={link.title}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={link.title}
                          title={`${link.title} — ${LINK_DESCRIPTIONS[link.title] ?? ''}`}
                          className="flex size-9 items-center justify-center border border-border text-muted-foreground transition-colors hover:border-foreground/40 hover:bg-muted/30 hover:text-foreground"
                        >
                          <Icon className="size-4" />
                        </a>
                      )
                    })}
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 border border-border sm:mt-8 sm:grid-cols-4">
                  {IMPACT_STATS.map((stat, index) => {
                    const displayValue =
                      stat.label === 'GitHub followers'
                        ? `${formattedFollowers}+`
                        : stat.value
                    return (
                      <div
                        key={stat.label}
                        className={cn(
                          'group bg-background px-3 py-2.5 transition-colors sm:py-3 hover:bg-muted/20',
                          STAT_BORDER_CLASSES[index]
                        )}
                      >
                        <p className="font-heading text-xl font-semibold tracking-tight tabular-nums sm:text-2xl">
                          {displayValue}
                        </p>
                        <p className="mt-0.5 font-mono text-4xs leading-snug tracking-[0.1em] text-muted-foreground uppercase">
                          {stat.label}
                        </p>
                      </div>
                    )
                  })}
                </div>
              </Reveal>

              <div className="relative border-t border-border p-4 sm:p-7 lg:border-t-0 lg:border-l lg:p-6 xl:p-8">
                <div className="sticky top-24 space-y-3">
                  <div className="flex items-center justify-between">
                    <CornerBadge className="text-3xs">
                      Operator Profile
                    </CornerBadge>
                    <span className="font-mono text-4xs tracking-[0.14em] text-muted-foreground/50 uppercase">
                      live
                    </span>
                  </div>
                  <IdentityCard avatar={avatar} role="AI Engineer" />
                  {resume && (
                    <a
                      href={resume.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between border border-border px-3 py-2.5 font-mono text-3xs tracking-[0.14em] text-muted-foreground uppercase transition-colors hover:border-foreground/40 hover:text-foreground"
                    >
                      <span className="inline-flex items-center gap-2">
                        <FileDown className="size-3.5" />
                        Download resume
                      </span>
                      <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </FrameBody>
        </Frame>
      </div>
    </section>
  )
}
