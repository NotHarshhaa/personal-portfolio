'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { Link } from 'next-view-transitions'
import { ArrowRight, BadgeCheck, Clock as ClockIcon, FileText, MapPin } from 'lucide-react'
import { data } from '@/constants'
import { IMPACT_STATS, LINK_DESCRIPTIONS } from '@/data/personal'
import { Button } from './ui/button'
import { Clock } from './ui/clock'
import { ViewsCount } from './views-count'

const SOCIALS = ['GitHub', 'LinkedIn', 'Blog']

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
      className="panel relative overflow-hidden rounded-3xl"
    >
      {/* The portrait's teal backdrop fades into the panel on its inner edges */}
      <Image
        src="/assets/avatar.png"
        alt={`Portrait of ${avatar.name}`}
        width={1254}
        height={1254}
        priority
        sizes="(min-width: 1024px) 560px, 100vw"
        className="h-80 w-full object-cover object-[50%_12%] mask-b-from-60% lg:absolute lg:top-0 lg:right-0 lg:h-[34rem] lg:w-[46%] lg:mask-b-from-75% lg:mask-l-from-55%"
      />

      <div className="relative px-5 pb-8 max-lg:-mt-12 sm:px-8 lg:flex lg:min-h-[34rem] lg:max-w-[62%] lg:flex-col lg:justify-center lg:px-12 lg:py-12">
        <h1
          id="intro-title"
          className="text-5xl leading-[0.98] font-semibold sm:text-7xl xl:text-8xl"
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
          <Button asChild size="lg" variant="outline">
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
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={title}
                title={`${title}: ${LINK_DESCRIPTIONS[title] ?? ''}`}
                className="flex size-11 items-center justify-center rounded-full bg-card transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <Icon className="size-4.5" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <dl className="relative grid grid-cols-2 gap-x-6 gap-y-6 border-t border-border px-5 py-7 sm:px-8 lg:grid-cols-4 lg:px-12">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col">
            <dt className="order-2 mt-1.5 text-muted-foreground">{stat.label}</dt>
            <dd className="order-1 font-heading text-4xl leading-none font-semibold tabular-nums sm:text-5xl">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>

      <ul className="relative flex flex-wrap gap-x-6 gap-y-2 border-t border-border px-5 py-4 text-muted-foreground sm:px-8 lg:px-12">
        <li className="flex items-center gap-2">
          <BadgeCheck aria-hidden className="size-4 shrink-0" />
          Available for work
        </li>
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
