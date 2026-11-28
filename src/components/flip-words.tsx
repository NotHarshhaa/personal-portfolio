'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

/**
 * Cycling word animation ported from the reference portfolio:
 * each word blurs/slides in, holds, then blurs/slides out to the next.
 */
export function FlipWords({
  words,
  interval = 2300,
  className
}: {
  words: string[]
  interval?: number
  className?: string
}) {
  const reduceMotion = useReducedMotion()
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (words.length <= 1) return
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length)
    }, interval)

    return () => clearInterval(timer)
  }, [words.length, interval])

  if (words.length === 0) return null

  const currentWord = words[index % words.length]

  return (
    <span
      className={cn(
        'relative inline-block min-w-[16ch] align-baseline sm:min-w-[20ch]',
        className
      )}
      aria-live="polite"
    >
      {reduceMotion ? (
        <span className="inline-block">{currentWord}</span>
      ) : (
        <AnimatePresence mode="wait">
          <motion.span
            key={currentWord}
            initial={{ opacity: 0, y: 10, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -10, filter: 'blur(8px)' }}
            transition={{ duration: 0.3 }}
            className="inline-block"
          >
            {currentWord}
          </motion.span>
        </AnimatePresence>
      )}
    </span>
  )
}
