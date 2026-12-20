'use client'

import { ArrowUpRight, ChevronDown, Download, ExternalLink } from 'lucide-react'
import { DropdownMenu } from 'radix-ui'
import { cn } from '@/lib/utils'
import { CV_URL, RESUMES, resumePdfUrl, resumeViewUrl } from '@/data/personal'
import { Button } from './ui/button'
import { menuClass, menuItemClass } from './ui/menu'

/** Split button: opens the interactive CV, or a menu with the three role-tailored PDFs. */
export function ResumeMenu() {
  return (
    <DropdownMenu.Root modal={false}>
      <div className="flex gap-0.5">
        <Button asChild className="rounded-r-md pr-3 pl-5 active:rounded-r-md">
          <a href={CV_URL} target="_blank" rel="noopener noreferrer">
            Resume
          </a>
        </Button>
        <DropdownMenu.Trigger asChild>
          <Button
            aria-label="Resume downloads"
            className="w-11 rounded-l-md px-0 data-[state=open]:rounded-[1.375rem]"
          >
            <ChevronDown className="size-5 transition-transform duration-300 group-data-[state=open]/button:rotate-180" />
          </Button>
        </DropdownMenu.Trigger>
      </div>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={8}
          className={cn(menuClass, 'w-[min(92vw,22rem)]')}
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
                  className={cn(menuItemClass, 'min-w-0 flex-1')}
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
                  className="flex w-11 shrink-0 items-center justify-center rounded-xl text-muted-foreground outline-none focus:bg-foreground/8 focus:text-foreground"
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
              className={cn(menuItemClass, 'justify-between')}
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
