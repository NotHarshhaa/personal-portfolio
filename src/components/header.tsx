'use client'

import { useCallback, useEffect, useState } from 'react'
import Image from 'next/image'
import { Link } from 'next-view-transitions'
import { ArrowUpRight, Download, Menu, Moon, Search, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { data, navLinks } from '@/constants'
import { RESUMES, resumePdfUrl } from '@/data/personal'
import { KeyboardShortcuts } from './keyboard-shortcuts'
import { KeyboardShortcutsModal } from './keyboard-shortcuts-modal'
import { ModeToggle } from './mode-toggle'
import { NavigationBar, NavigationRail } from './navigation'
import { ResumeMenu } from './resume-menu'
import { BottomSheet } from './ui/bottom-sheet'
import { Button } from './ui/button'
import { Tooltip } from './ui/tooltip'

export function Header() {
  const { resolvedTheme, setTheme } = useTheme()
  const [showShortcuts, setShowShortcuts] = useState(false)
  const [sheetOpen, setSheetOpen] = useState(false)
  const closeSheet = useCallback(() => setSheetOpen(false), [])
  const openShortcuts = useCallback(() => setShowShortcuts(true), [])

  // Everything in the sheet is already on screen once the window is wide enough.
  useEffect(() => {
    if (!sheetOpen) return
    const desktop = window.matchMedia('(min-width: 1024px)')
    desktop.addEventListener('change', closeSheet)
    return () => desktop.removeEventListener('change', closeSheet)
  }, [sheetOpen, closeSheet])

  const openPalette = () => window.dispatchEvent(new CustomEvent('open-command-palette'))

  return (
    <>
      <KeyboardShortcuts onShowModal={openShortcuts} />
      <NavigationRail onShowShortcuts={openShortcuts} />

      <header className="app-bar sticky top-0 z-40">
        <div className="site-shell flex h-18 items-center gap-2 sm:gap-3">
          <Link
            href="/"
            aria-label="Harshhaa, home"
            className="flex shrink-0 items-center gap-2.5 text-title-lg font-semibold lg:hidden"
          >
            <Image src="/logo.svg" alt="" width={32} height={32} className="size-8" />
            <span className="max-md:hidden">Harshhaa</span>
          </Link>

          <button
            type="button"
            onClick={openPalette}
            className="state-layer flex h-12 min-w-0 flex-1 items-center gap-3 rounded-full bg-card px-4 text-left text-muted-foreground shadow-e1 lg:max-w-xl"
          >
            <Search aria-hidden className="size-5 shrink-0 text-foreground" />
            <span className="min-w-0 flex-1 truncate">
              Search<span className="max-sm:hidden"> pages, projects and commands</span>
            </span>
            <kbd className="rounded-md bg-muted px-2 py-0.5 font-sans text-label-md font-medium max-lg:hidden">
              Ctrl K
            </kbd>
          </button>

          <div className="ml-auto flex shrink-0 items-center gap-2">
            {/* The `dark` class moves the switch, which avoids a hydration mismatch. */}
            <Tooltip label="Light or dark theme">
              <button
                type="button"
                onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
                aria-label="Toggle theme"
                className="theme-switch mx-1"
              >
                <span>
                  <Sun className="dark:hidden" />
                  <Moon className="hidden dark:block" />
                </span>
              </button>
            </Tooltip>
            <div className="max-sm:hidden">
              <ResumeMenu />
            </div>
            <Button
              variant="ghost"
              size="icon-round"
              onClick={() => setSheetOpen(true)}
              aria-label="More"
              aria-haspopup="dialog"
              className="lg:hidden"
            >
              <Menu />
            </Button>
          </div>
        </div>
      </header>

      <NavigationBar />
      <BottomSheet title="More" open={sheetOpen} onOpenChange={setSheetOpen}>
        <MoreSheet onClose={closeSheet} />
      </BottomSheet>
      <KeyboardShortcutsModal isOpen={showShortcuts} onOpenChange={setShowShortcuts} />
    </>
  )
}

const rowClass = 'state-layer flex min-h-14 items-center justify-between gap-3 px-4 py-2.5'
const headingClass = 'mb-2 px-1 text-label-lg font-medium text-primary'

/** What the navigation bar has no room for. */
function MoreSheet({ onClose }: { onClose: () => void }) {
  return (
    <div className="space-y-5">
      <section aria-labelledby="menu-resumes">
        <h3 id="menu-resumes" className={headingClass}>
          Resumes (PDF)
        </h3>
        <ul className="group-list">
          {RESUMES.map((resume) => (
            <li key={resume.id}>
              <a
                href={resumePdfUrl(resume)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className={rowClass}
              >
                <span>
                  <span className="block font-medium">{resume.label}</span>
                  <span className="block text-body-md text-muted-foreground">{resume.hint}</span>
                </span>
                <Download aria-hidden className="size-5 shrink-0 text-muted-foreground" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="menu-links">
        <h3 id="menu-links" className={headingClass}>
          Links
        </h3>
        <ul className="group-list">
          {navLinks
            .filter((link) => link.external)
            .map((link) => (
              <li key={link.label}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClose}
                  className={rowClass}
                >
                  <span className="font-medium">{link.title}</span>
                  <ArrowUpRight aria-hidden className="size-5 text-muted-foreground" />
                </a>
              </li>
            ))}
          <li className="grid grid-cols-3">
            {data.links.slice(0, 3).map(({ title, url, icon: Icon }) => (
              <a
                key={title}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={title}
                className="state-layer grid h-14 place-items-center"
              >
                <Icon className="size-5" />
              </a>
            ))}
          </li>
        </ul>
      </section>

      <div className="flex items-center justify-between gap-3 px-1">
        <span className="text-label-lg font-medium text-primary">Theme</span>
        <ModeToggle />
      </div>
    </div>
  )
}
