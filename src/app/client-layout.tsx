'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'
import { AIAgentModal } from '@/components/ai-agent-modal'
import { CommandPalette } from '@/components/command-palette'

export function ClientLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const reduceMotion = useReducedMotion()

  return (
    <>
      {/* initial={false} keeps SSR HTML fully rendered; page transitions still animate on navigation */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={pathname}
          initial={reduceMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
          }
          className="min-h-[calc(100vh-4rem)]"
        >
          {children}
        </motion.div>
      </AnimatePresence>
      <AIAgentModal />
      <CommandPalette />
    </>
  )
}
