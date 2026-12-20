'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { Link } from 'next-view-transitions'
import {
  ArrowRight,
  BriefcaseBusiness,
  Clock as ClockIcon,
  FileText,
  MapPin,
  Plug,
  Star,
  Users
} from 'lucide-react'
import { data } from '@/constants'
import { IMPACT_STATS, LINK_DESCRIPTIONS } from '@/data/personal'
import { OpenToWork } from './open-to-work'
import { Button } from './ui/button'
import { Clock } from './ui/clock'
import { Tooltip } from './ui/tooltip'
import { ViewsCount } from './views-count'

const SOCIALS = ['GitHub', 'LinkedIn', 'Blog']

/** In the order of IMPACT_STATS */
const STAT_STYLES = [
  { icon: BriefcaseBusiness, shape: '[--shape:var(--shape-cookie)]' },
  { icon: Plug, shape: '[--shape:var(--shape-clover)]' },
  { icon: Users, shape: '[--shape:var(--shape-pentagon)]' },
  { icon: Star, shape: '[--shape:var(--shape-sunny)]' }
]

export function Hero() {
  const { avatar, about, links } = data
  const socials = links.filter((link) => SOCIALS.includes(link.title))
  const resume = links.find((link) => link.title === 'Resume')

  const [followers, setFollowers] = useState(3579)

  useEffect(() => {
    fetch('/api/github')
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (typeof payload?.user?.followers === 'number') setFollowers(payload.user.followers)
      })
      .catch(() => {})
  }, [])

  const shortFollowers =
    followers >= 1000 ? `${(followers / 1000).toFixed(1)}K` : String(followers)

  const stats = IMPACT_STATS.map((stat) =>
    stat.label === 'GitHub followers' ? { ...stat, value: `${shortFollowers}+` } : stat
  )

  return (
    <section
      id="intro"
      aria-labelledby="intro-title"
      className="panel relative isolate overflow-hidden rounded-3xl"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 right-0 -z-10 h-[34rem] w-full lg:w-[25rem] xl:w-[31rem]"
      >
        <span className="animate-drift morph absolute -top-24 -right-24 size-80 bg-tonal [--shape:var(--shape-sunny)]" />
        <span className="animate-drift morph absolute top-64 left-4 size-28 bg-tertiary-container [--shape:var(--shape-clover)] lg:top-88 lg:left-0 lg:size-40" />
        <span className="animate-drift morph absolute top-6 left-8 size-16 bg-card [--shape:var(--shape-pentagon)]" />
      </div>

      <div className="relative mx-auto mt-8 size-72 sm:size-80 lg:absolute lg:top-16 lg:right-6 lg:mt-0 lg:size-[21rem] xl:top-12 xl:right-12 xl:size-[27rem]">
        <OpenToWork>
          <Image
            src="/assets/avatar.png"
            alt={`Portrait of ${avatar.name}`}
            fill
            priority
            sizes="(min-width: 1024px) 464px, 320px"
            className="shape-cookie object-contain"
          />
        </OpenToWork>
      </div>

      <div className="relative px-5 pt-6 pb-8 sm:px-8 lg:flex lg:min-h-[34rem] lg:max-w-[60%] lg:flex-col lg:justify-center lg:px-12 lg:py-12">
        <h1
          id="intro-title"
          className="text-[3.25rem] leading-none font-bold tracking-tight sm:text-7xl xl:text-[5.75rem]"
        >
          Hey, I&apos;m Harshhaa
        </h1>
        <p className="mt-5 max-w-xl font-heading text-xl font-medium text-balance text-primary sm:text-2xl">
          {(about.roles ?? [about.role]).join(', ')}
        </p>
        <p className="mt-3 max-w-xl text-lg text-pretty text-muted-foreground">{about.headline}</p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button asChild size="lg">
            <Link href="/projects">
              View my work
              <ArrowRight />
            </Link>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <Link href="/contact">Get in touch</Link>
          </Button>
          {resume && (
            <Button asChild size="lg" variant="outline">
              <a href={resume.url} target="_blank" rel="noopener noreferrer">
                <FileText />
                View resume
              </a>
            </Button>
          )}
        </div>

        <ul className="mt-6 flex items-center gap-2">
          {socials.map(({ title, url, icon: Icon }) => (
            <li key={title}>
              <Tooltip label={`${title}: ${LINK_DESCRIPTIONS[title] ?? ''}`}>
                <Button asChild variant="secondary" size="icon-wide">
                  <a href={url} target="_blank" rel="noopener noreferrer" aria-label={title}>
                    <Icon />
                  </a>
                </Button>
              </Tooltip>
            </li>
          ))}
        </ul>
      </div>

      <dl className="group-list relative mx-3 grid-cols-2 sm:mx-4 xl:grid-cols-4">
        {stats.map((stat, index) => {
          const { icon: Icon, shape } = STAT_STYLES[index % STAT_STYLES.length]!
          return (
            <div
              key={stat.label}
              className="group relative flex flex-col p-5 max-sm:pt-18 sm:pl-24 xl:py-6"
            >
              <dt className="order-2 mt-1.5 leading-snug text-muted-foreground">{stat.label}</dt>
              <dd className="order-1 font-heading text-4xl leading-none font-semibold tabular-nums sm:text-[2.75rem]">
                {stat.value}
                <span
                  aria-hidden
                  className={`morph absolute top-5 left-5 grid size-10 place-items-center bg-primary text-primary-foreground group-hover:[--shape:var(--shape-burst)] sm:top-[calc(50%-1.75rem)] sm:size-14 ${shape}`}
                >
                  <Icon className="size-5 sm:size-6" />
                </span>
              </dd>
            </div>
          )
        })}
      </dl>

      <ul className="relative flex flex-wrap gap-x-6 gap-y-2 px-6 py-5 text-muted-foreground sm:px-8 lg:px-12">
        <li className="flex items-center gap-2">
          <MapPin aria-hidden className="size-4 shrink-0" />
          Hyderabad, India
        </li>
        <li className="flex items-center gap-2">
          <ClockIcon aria-hidden className="size-4 shrink-0" />
          <span>
            <Clock className="tabular-nums" /> (UTC+5:30)
          </span>
        </li>
        <ViewsCount />
      </ul>
    </section>
  )
}
