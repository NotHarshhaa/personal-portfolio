'use client'

import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { Button } from './ui/button'

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    let ticking = false

    const updateVisibility = () => {
      setIsVisible(window.scrollY > 300)
    }

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateVisibility()
          ticking = false
        })
        ticking = true
      }
    }

    updateVisibility()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  if (!isVisible) return null

  return (
    <div className="fixed right-4 bottom-16 sm:right-6 sm:bottom-20 z-40">
      <Button
        onClick={scrollToTop}
        size="icon"
        variant="default"
        aria-label="Scroll to top"
      >
        <ArrowUp className="size-5" />
      </Button>
    </div>
  )
}
