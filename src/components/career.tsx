import { ArrowUpRight, GraduationCap } from 'lucide-react'
import { data } from '@/constants'
import { cn } from '@/lib/utils'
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

const JOB_SHAPES = [
  '[--shape:var(--shape-cookie)]',
  '[--shape:var(--shape-clover)]',
  '[--shape:var(--shape-pentagon)]',
  '[--shape:var(--shape-sunny)]'
]

/** "Tata Consultancy Services" becomes TCS; names that start with one, such as IBM, keep it */
function monogram(company: string) {
  const words = company.split(' ').filter((word) => /^\w/.test(word))
  return /^[A-Z0-9]+$/.test(words[0]!) ? words[0] : words.map((word) => word[0]).join('')
}

export function Career() {
  return (
    <>
      <PageHeader title="Experience across AI engineering, DevOps, and cloud" />

      <ol className="mt-8 space-y-3">
        {data.career.flatMap((entry, index) =>
          entry.jobs.map((job) => {
            const current = job.end === 'Present'
            const shape = JOB_SHAPES[index % JOB_SHAPES.length]
            const isDegree = job.title.startsWith('B.Tech')
            return (
              <li
                key={`${entry.company}-${job.title}-${job.start}`}
                className="group relative sm:pl-24"
              >
                <span
                  aria-hidden
                  className="absolute top-20 -bottom-8 left-[2.1875rem] hidden w-0.5 bg-border group-last:hidden sm:block"
                />
                <span
                  aria-hidden
                  className={cn(
                    'morph absolute top-6 left-0 hidden size-18 items-center justify-center font-heading font-semibold sm:flex',
                    shape,
                    current
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-tonal text-tonal-foreground'
                  )}
                >
                  {isDegree ? <GraduationCap className="size-7" /> : monogram(entry.company)}
                </span>
                <div
                  className={cn(
                    'rounded-2xl p-5 sm:p-8',
                    current
                      ? 'bg-primary-container text-primary-container-foreground [--muted-foreground:var(--foreground)]'
                      : 'bg-card'
                  )}
                >
                  <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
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
                    </div>
                    <p
                      className={cn(
                        'rounded-lg px-4 py-1.5 text-label-lg font-medium tabular-nums',
                        current
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-tonal text-tonal-foreground'
                      )}
                    >
                      {job.start} – {job.end}
                    </p>
                  </div>
                  <ul className="mt-5 max-w-4xl space-y-3 text-lg">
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
            )
          })
        )}
      </ol>
    </>
  )
}
