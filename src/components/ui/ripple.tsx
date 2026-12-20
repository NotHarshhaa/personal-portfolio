'use client'

import { useEffect } from 'react'

const TARGETS = "[data-slot='button'], .state-layer, [data-ripple]"

/**
 * One listener plays the Material ripple for every pressable surface. It animates the
 * element's own ::after (see globals.css), so no nodes are added that React doesn't know of.
 */
export function Ripple() {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    const onPointerDown = (event: PointerEvent) => {
      if (reduceMotion.matches || !(event.target instanceof Element)) return
      const target = event.target.closest<HTMLElement>(TARGETS)
      if (!target) return

      const box = target.getBoundingClientRect()
      const x = event.clientX - box.left
      const y = event.clientY - box.top
      const radius = Math.hypot(Math.max(x, box.width - x), Math.max(y, box.height - y))
      target.style.setProperty('--ripple-x', `${x}px`)
      target.style.setProperty('--ripple-y', `${y}px`)
      target.animate(
        [
          { '--ripple-r': '0px', opacity: 0.16 },
          { '--ripple-r': `${radius}px`, opacity: 0.12, offset: 0.6 },
          { '--ripple-r': `${radius}px`, opacity: 0 }
        ] as Keyframe[],
        { duration: 550, easing: 'cubic-bezier(0.2, 0, 0, 1)', pseudoElement: '::after' }
      )
    }

    document.addEventListener('pointerdown', onPointerDown, { passive: true })
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [])

  return null
}
