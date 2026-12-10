'use client'

import { DropdownMenu } from 'radix-ui'
import { ArrowUpRight, ChevronDown, Download, ExternalLink, FileText } from 'lucide-react'
import { CV_URL, RESUMES, resumePdfUrl, resumeViewUrl } from '@/data/personal'
import { cn } from '@/lib/utils'

/**
 * Header "Resume" menu: the three role-tailored PDFs plus the interactive CV.
 * Each row downloads the PDF; the side icon opens it read-only in Google Docs.
 */
export function ResumeMenu({ className }: { className?: string }) {
  return (
    <DropdownMenu.Root modal={false}>
      <DropdownMenu.Trigger asChild>
        <button
          type="button"
          className={cn(
            'group inline-flex items-center gap-1.5 bg-foreground px-2.5 py-1 font-mono text-2xs font-semibold tracking-[0.12em] text-background uppercase outline-none transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-signal/60 focus-visible:ring-offset-1 focus-visible:ring-offset-background',
            className
          )}
          aria-label="Download resume"
        >
          <FileText className="size-3.5" />
          Resume
          <ChevronDown className="size-3 opacity-70 transition-transform duration-200 group-data-[state=open]:rotate-180" />
        </button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={10}
          className="z-[60] w-[min(92vw,21rem)] border border-border bg-background/95 p-1.5 shadow-[0_24px_48px_-24px_oklch(0_0_0/0.45)] backdrop-blur-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[side=bottom]:slide-in-from-top-2"
        >
          <DropdownMenu.Label className="flex items-center justify-between px-2.5 pt-1 pb-2 font-mono text-3xs tracking-[0.16em] text-muted-foreground uppercase">
            <span>Resumes · PDF</span>
            <span className="text-muted-foreground/60">{RESUMES.length} roles</span>
          </DropdownMenu.Label>

          {RESUMES.map((r) => (
            <div key={r.id} className="flex items-stretch">
              <DropdownMenu.Item asChild>
                <a
                  href={resumePdfUrl(r)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Download ${r.label} resume (PDF)`}
                  className="group/item flex min-w-0 flex-1 cursor-pointer items-center gap-2.5 px-2.5 py-2 outline-none transition-colors hover:bg-muted/50 focus:bg-muted/50"
                >
                  <span className="flex size-7 shrink-0 items-center justify-center border border-border bg-muted/30 text-muted-foreground transition-colors group-hover/item:border-foreground/30 group-hover/item:text-foreground group-focus/item:text-foreground">
                    <Download className="size-3.5" />
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className="truncate text-sm font-medium text-foreground">{r.label}</span>
                    <span className="truncate font-mono text-3xs text-muted-foreground">{r.hint}</span>
                  </span>
                </a>
              </DropdownMenu.Item>
              <DropdownMenu.Item asChild>
                <a
                  href={resumeViewUrl(r)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${r.label} resume in Google Docs`}
                  title="View in Google Docs"
                  className="flex w-9 shrink-0 cursor-pointer items-center justify-center text-muted-foreground outline-none transition-colors hover:bg-muted/50 hover:text-foreground focus:bg-muted/50"
                >
                  <ExternalLink className="size-3.5" />
                </a>
              </DropdownMenu.Item>
            </div>
          ))}

          <DropdownMenu.Separator className="my-1.5 h-px bg-border" />
          <DropdownMenu.Item asChild>
            <a
              href={CV_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex cursor-pointer items-center justify-between gap-2 px-2.5 py-2 text-xs outline-none transition-colors hover:bg-muted/50 focus:bg-muted/50"
            >
              <span className="flex flex-col">
                <span className="font-medium text-foreground">Interactive CV</span>
                <span className="font-mono text-3xs text-muted-foreground">Switch focus between all three roles</span>
              </span>
              <ArrowUpRight className="size-3.5 text-muted-foreground" />
            </a>
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  )
}
