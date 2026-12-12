import { ArrowUpRight } from 'lucide-react'
import { data } from '@/constants'
import { PageHeader } from './section'

/** Emphasises the topic in "Topic: what was done" lines so they can be scanned. */
function Line({ text }: { text: string }) {
  const at = text.indexOf(': ')
  if (at < 0 || at > 60) return <>{text}</>
  return (
    <>
      <strong className="font-semibold">{text.slice(0, at + 1)}</strong>
      {text.slice(at + 1)}
    </>
  )
}

export function Career() {
  return (
    <>
      <PageHeader title="Experience across AI engineering, DevOps, and cloud" />

      <ol className="mt-10 divide-y divide-border border-y border-border">
          {data.career.flatMap((entry) =>
            entry.jobs.map((job) => (
              <li
                key={`${entry.company}-${job.title}-${job.start}`}
                className="grid gap-x-8 gap-y-2 py-8 sm:grid-cols-[12rem_minmax(0,1fr)] sm:py-10"
              >
                <p className="font-medium text-muted-foreground tabular-nums sm:pt-1.5">
                  {job.start} – {job.end}
                </p>
                <div className="min-w-0">
                  <h2 className="text-2xl leading-snug font-semibold">{job.title}</h2>
                  <p className="mt-1 flex flex-wrap items-center gap-x-2">
                    {entry.link ? (
                      <a
                        href={entry.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
                      >
                        {entry.company}
                        <ArrowUpRight aria-hidden className="size-4" />
                      </a>
                    ) : (
                      <span className="font-medium text-primary">{entry.company}</span>
                    )}
                    <span className="text-muted-foreground">{entry.badges.join(' · ')}</span>
                  </p>
                  <ul className="mt-5 max-w-3xl space-y-3 text-lg">
                    {job.description.map((line) => (
                      <li key={line} className="flex gap-3 leading-relaxed text-pretty">
                        <span
                          aria-hidden
                          className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-primary"
                        />
                        <span>
                          <Line text={line} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))
          )}
      </ol>
    </>
  )
}
