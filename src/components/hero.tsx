'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { Link } from 'next-view-transitions'
import { ArrowRight, BadgeCheck, Clock as ClockIcon, FileText, MapPin } from 'lucide-react'
import { data } from '@/constants'
import { IMPACT_STATS, LINK_DESCRIPTIONS } from '@/data/personal'
import { OpenToWork } from './open-to-work'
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
      <div className="relative mx-auto mt-6 size-72 sm:size-80 lg:absolute lg:top-10 lg:right-10 lg:mt-0 lg:size-[27rem] xl:right-14 xl:size-[29rem]">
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

      <div className="relative px-5 pt-6 pb-8 sm:px-8 lg:flex lg:min-h-[34rem] lg:max-w-[58%] lg:flex-col lg:justify-center lg:px-12 lg:py-12">
        <h1
          id="intro-title"
          className="text-5xl leading-none font-semibold sm:text-7xl xl:text-[5.5rem]"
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
                className="flex size-11 items-center justify-center rounded-3xl bg-tonal text-tonal-foreground transition-[background-color,color,border-radius] duration-200 hover:rounded-2xl hover:bg-primary hover:text-primary-foreground active:rounded-xl"
              >
                <Icon className="size-4.5" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <dl className="relative mx-3 grid grid-cols-2 gap-2 *:rounded-2xl *:bg-card sm:mx-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col p-5 lg:px-8 lg:py-6">
            <dt className="order-2 mt-1.5 text-muted-foreground">{stat.label}</dt>
            <dd className="order-1 font-heading text-4xl leading-none font-semibold tabular-nums sm:text-5xl">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>

      <ul className="relative flex flex-wrap gap-x-6 gap-y-2 px-6 py-5 text-muted-foreground sm:px-8 lg:px-12">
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
