import { LoadingIndicator } from '@/components/ui/progress'

export function Loader() {
  return (
    <div role="status" className="flex min-h-[40vh] items-center justify-center">
      <span className="sr-only">Loading…</span>
      <LoadingIndicator contained className="size-16" />
    </div>
  )
}
