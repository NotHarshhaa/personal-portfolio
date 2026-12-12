import { ArrowUpRight } from 'lucide-react'
import { data } from '@/constants'
import { Card, PageHeader } from './section'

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

      <Card className="mt-8">
        <ol className="divide-y divide-border">
          {data.career.flatMap((entry) =>
            entry.jobs.map((job) => (
              <li
                key={`${entry.company}-${job.title}-${job.start}`}
                className="grid gap-x-8 gap-y-2 p-5 sm:grid-cols-[10rem_minmax(0,1fr)] sm:p-7"
              >
                <p className="text-sm text-muted-foreground sm:pt-1">
                  {job.start} – {job.end}
                </p>
                <div className="min-w-0">
                  <h2 className="text-xl leading-snug font-semibold">{job.title}</h2>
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
                  <ul className="mt-4 max-w-3xl space-y-2.5">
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
      </Card>
    </>
  )
}
