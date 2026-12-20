'use client'

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Button } from './button'

/** Uncontained carousel: cards snap to the start and run off the edge of the page. */
export function Carousel({ label, children }: { label: string; children: ReactNode }) {
  const listRef = useRef<HTMLUListElement>(null)
  const [edges, setEdges] = useState({ start: true, end: false })

  const updateEdges = useCallback(() => {
    const list = listRef.current
    if (!list) return
    const start = list.scrollLeft < 8
    const end = list.scrollLeft + list.clientWidth > list.scrollWidth - 8
    setEdges((prev) => (prev.start === start && prev.end === end ? prev : { start, end }))
  }, [])

  useEffect(() => {
    const list = listRef.current
    if (!list) return
    const observer = new ResizeObserver(updateEdges)
    observer.observe(list)
    return () => observer.disconnect()
  }, [updateEdges])

  const move = (direction: 1 | -1) => {
    const list = listRef.current
    if (!list) return
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    list.scrollBy({
      left: direction * list.clientWidth * 0.8,
      behavior: reduceMotion ? 'auto' : 'smooth'
    })
  }

  return (
    <div role="group" aria-roledescription="carousel" aria-label={label}>
      <ul
        ref={listRef}
        onScroll={updateEdges}
        className="tone-cycle no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-2 overflow-x-auto px-4 sm:mx-0 sm:scroll-px-0 sm:rounded-2xl sm:px-0"
      >
        {children}
      </ul>
      <div className="mt-3 flex justify-end gap-2">
        <Button
          variant="secondary"
          size="icon-wide"
          disabled={edges.start}
          onClick={() => move(-1)}
          aria-label="Previous"
        >
          <ArrowLeft />
        </Button>
        <Button
          variant="secondary"
          size="icon-wide"
          disabled={edges.end}
          onClick={() => move(1)}
          aria-label="Next"
        >
          <ArrowRight />
        </Button>
      </div>
    </div>
  )
}
