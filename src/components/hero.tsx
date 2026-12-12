'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { Link } from 'next-view-transitions'
import { ArrowRight, Briefcase, Clock as ClockIcon, FileText, MapPin } from 'lucide-react'
import { data } from '@/constants'
import { IMPACT_STATS, LINK_DESCRIPTIONS } from '@/data/personal'
import { Card, StatGrid, Tags } from './section'
import { Button } from './ui/button'
import { Clock } from './ui/clock'
import { ViewsCount } from './views-count'

const SOCIALS = ['GitHub', 'LinkedIn', 'Blog']

export function Hero() {
  const { avatar, about, links, specialties } = data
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
    <section id="intro" aria-labelledby="intro-title">
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-14">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
            <span aria-hidden className="size-2 rounded-full bg-primary" />
            Available for work
          </p>
          <h1
            id="intro-title"
            className="mt-5 text-4xl leading-[1.05] font-semibold sm:text-6xl"
          >
            Hey, I&apos;m <span className="text-primary">Harshhaa</span>
          </h1>
          <p className="mt-4 max-w-2xl font-heading text-lg font-medium text-balance sm:text-xl">
            {(about.roles ?? [about.role]).join(' · ')}
          </p>
          <p className="mt-3 max-w-2xl text-lg text-pretty text-muted-foreground">
            {about.headline}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <Link href="/projects">
                View my work
                <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/contact">Get in touch</Link>
            </Button>
            <ul className="flex items-center gap-2">
              {socials.map(({ title, url, icon: Icon }) => (
                <li key={title}>
                  <Button asChild variant="outline" size="icon-round">
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={title}
                      title={`${title}: ${LINK_DESCRIPTIONS[title] ?? ''}`}
                    >
                      <Icon className="size-4.5" />
                    </a>
                  </Button>
                </li>
              ))}
            </ul>
          </div>

          <Tags items={specialties} className="mt-8" />
        </div>

        <Card className="overflow-hidden max-lg:flex max-lg:items-stretch">
          <Image
            src="/assets/avatar.png"
            alt={`Portrait of ${avatar.name}`}
            width={304}
            height={304}
            priority
            className="object-cover max-lg:w-2/5 max-lg:max-w-64 lg:aspect-square lg:w-full"
          />
          <div className="min-w-0 flex-1 p-5">
            <p className="font-heading text-lg leading-snug font-semibold">
              Harshhaa Vardhan Reddy
            </p>
            <p className="text-primary">AI Engineer</p>
            <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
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
              <li className="flex items-center gap-2">
                <Briefcase aria-hidden className="size-4 shrink-0" />
                5+ years of experience
              </li>
              <ViewsCount />
            </ul>
            {resume && (
              <Button asChild variant="outline" className="mt-4 w-full">
                <a href={resume.url} target="_blank" rel="noopener noreferrer">
                  <FileText />
                  View resume
                </a>
              </Button>
            )}
          </div>
        </Card>
      </div>

      <div className="mt-10 sm:mt-12">
        <StatGrid stats={stats} />
      </div>
    </section>
  )
}
