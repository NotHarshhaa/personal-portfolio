'use client'

import { useCallback, useEffect, useState } from 'react'
import Image from 'next/image'
import { Link } from 'next-view-transitions'
import { ArrowUpRight, Download, Keyboard, Menu, Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { data, navLinks } from '@/constants'
import { RESUMES, resumePdfUrl } from '@/data/personal'
import { KeyboardShortcuts } from './keyboard-shortcuts'
import { KeyboardShortcutsModal } from './keyboard-shortcuts-modal'
import { ModeToggle } from './mode-toggle'
import { NavigationBar, NavigationTabs } from './navigation'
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

  // A refresh a few pixels down would come back there, with the bar overlapping the top of
  // the page. When leaving near the top, tell the browser not to restore the position.
  useEffect(() => {
    const restore = () => {
      history.scrollRestoration = 'auto'
    }
    const onPageHide = () => {
      if (window.scrollY < 100) history.scrollRestoration = 'manual'
    }
    if (document.readyState === 'complete') restore()
    window.addEventListener('pageshow', restore)
    window.addEventListener('pagehide', onPageHide)
    return () => {
      window.removeEventListener('pageshow', restore)
      window.removeEventListener('pagehide', onPageHide)
    }
  }, [])

  // Everything in the sheet is already on screen once the window is wide enough.
  useEffect(() => {
    if (!sheetOpen) return
    const desktop = window.matchMedia('(min-width: 1024px)')
    desktop.addEventListener('change', closeSheet)
    return () => desktop.removeEventListener('change', closeSheet)
  }, [sheetOpen, closeSheet])

  return (
    <>
      <KeyboardShortcuts onShowModal={openShortcuts} />

      <header className="site-shell pointer-events-none sticky top-0 z-40 py-2">
        {/* Wider than the content by its own padding, so the logo lines up with the page. */}
        <div className="app-bar pointer-events-auto -mx-3 flex h-14 items-center justify-between gap-3 rounded-full px-3 lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <Link
            href="/"
            aria-label="Harshhaa, home"
            className="flex shrink-0 items-center gap-2.5 justify-self-start text-title-lg font-semibold"
          >
            <Image src="/logo.svg" alt="" width={32} height={32} className="size-8" />
            <span className="lg:max-xl:hidden">Harshhaa</span>
          </Link>

          <NavigationTabs />

          <div className="flex shrink-0 items-center gap-2 justify-self-end">
            <div className="max-lg:hidden">
              <Tooltip label="Keyboard shortcuts">
                <Button
                  variant="ghost"
                  size="icon-round"
                  onClick={openShortcuts}
                  aria-label="Keyboard shortcuts"
                >
                  <Keyboard />
                </Button>
              </Tooltip>
            </div>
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
