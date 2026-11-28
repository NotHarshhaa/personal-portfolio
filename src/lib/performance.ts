// Performance monitoring utilities
export const performanceUtils = {
  // Track Core Web Vitals
  trackWebVitals: () => {
    if (typeof window === 'undefined' || typeof PerformanceObserver === 'undefined') {
      return
    }

    const safeObserve = (
      entryTypes: string[],
      callback: (entries: PerformanceEntryList) => void
    ) => {
      try {
        new PerformanceObserver((entryList) => {
          callback(entryList.getEntries())
        }).observe({ entryTypes })
      } catch {
        // Entry type unsupported in current browser
      }
    }

    safeObserve(['largest-contentful-paint'], (entries) => {
      for (const entry of entries) {
        console.log('LCP:', entry.startTime)
      }
    })

    safeObserve(['first-input'], (entries) => {
      for (const entry of entries) {
        const fidEntry = entry as PerformanceEventTiming
        console.log('FID:', fidEntry.processingStart - fidEntry.startTime)
      }
    })

    safeObserve(['layout-shift'], (entries) => {
      let clsValue = 0
      for (const entry of entries) {
        const clsEntry = entry as PerformanceEntry & {
          value: number
          hadRecentInput: boolean
        }
        if (!clsEntry.hadRecentInput) {
          clsValue += clsEntry.value
        }
      }
      console.log('CLS:', clsValue)
    })
  },

  // Track page load time
  trackPageLoad: () => {
    if (typeof window === 'undefined') return
    window.addEventListener('load', () => {
      const navigation = window.performance.getEntriesByType(
        'navigation'
      )[0] as PerformanceNavigationTiming | undefined
      if (!navigation) return
      const loadTime = navigation.loadEventEnd - navigation.loadEventStart
      console.log('Page Load Time:', loadTime)
    })
  },

  // Track component render time
  trackComponentRender: (componentName: string) => {
    const start = window.performance.now()
    return () => {
      const end = window.performance.now()
      const duration = end - start
      console.log(`${componentName} render time:`, duration)
    }
  }
}
