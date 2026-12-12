'use client'

import { ArrowUpRight, ChevronDown, Download, ExternalLink } from 'lucide-react'
import { DropdownMenu } from 'radix-ui'
import { CV_URL, RESUMES, resumePdfUrl, resumeViewUrl } from '@/data/personal'
import { Button } from './ui/button'

/** The three role-tailored PDFs plus the interactive CV. */
export function ResumeMenu() {
  return (
    <DropdownMenu.Root modal={false}>
      <DropdownMenu.Trigger asChild>
        <Button className="rounded-full">
          Resume
          <ChevronDown className="transition-transform group-data-[state=open]/button:rotate-180" />
        </Button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={8}
          className="z-[60] w-[min(92vw,22rem)] rounded-2xl border border-border bg-popover p-2 shadow-xl outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0"
        >
          <DropdownMenu.Label className="px-3 pt-1.5 pb-1 text-sm text-muted-foreground">
            Download as PDF
          </DropdownMenu.Label>

          {RESUMES.map((resume) => (
            <div key={resume.id} className="flex items-stretch">
              <DropdownMenu.Item asChild>
                <a
                  href={resumePdfUrl(resume)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Download ${resume.label} resume (PDF)`}
                  className="flex min-w-0 flex-1 items-center gap-3 rounded-xl px-3 py-2.5 outline-none focus:bg-muted"
                >
                  <Download aria-hidden className="size-4 shrink-0 text-primary" />
                  <span className="min-w-0">
                    <span className="block truncate font-medium">{resume.label}</span>
                    <span className="block truncate text-sm text-muted-foreground">
                      {resume.hint}
                    </span>
                  </span>
                </a>
              </DropdownMenu.Item>
              <DropdownMenu.Item asChild>
                <a
                  href={resumeViewUrl(resume)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${resume.label} resume in Google Docs`}
                  title="View in Google Docs"
                  className="flex w-11 shrink-0 items-center justify-center rounded-xl text-muted-foreground outline-none focus:bg-muted focus:text-foreground"
                >
                  <ExternalLink className="size-4" />
                </a>
              </DropdownMenu.Item>
            </div>
          ))}

          <DropdownMenu.Separator className="mx-3 my-2 h-px bg-border" />
          <DropdownMenu.Item asChild>
            <a
              href={CV_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 outline-none focus:bg-muted"
            >
              <span>
                <span className="block font-medium">Interactive CV</span>
                <span className="block text-sm text-muted-foreground">
                  Switch focus between all three roles
                </span>
              </span>
              <ArrowUpRight aria-hidden className="size-4 shrink-0 text-muted-foreground" />
            </a>
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  )
}
