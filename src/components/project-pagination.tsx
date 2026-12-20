'use client'

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationNext,
  PaginationPrevious
} from '@/components/ui/pagination'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

function getVisiblePages(page: number, totalPages: number): Array<number | 'start' | 'end'> {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1)
  }

  const pages: Array<number | 'start' | 'end'> = [1]
  const start = Math.max(2, page - 1)
  const end = Math.min(totalPages - 1, page + 1)

  if (start > 2) pages.push('start')
  for (let i = start; i <= end; i++) pages.push(i)
  if (end < totalPages - 1) pages.push('end')
  pages.push(totalPages)

  return pages
}

export function ProjectPagination({
  page,
  totalPages,
  updatePage
}: {
  page: number
  totalPages: number
  updatePage: (page: number) => void
}) {
  const isFirst = page === 1
  const isLast = page === totalPages
  const visiblePages = getVisiblePages(page, totalPages)

  return (
    <Pagination>
      <PaginationContent className="flex flex-wrap items-center justify-center gap-2">
        <PaginationItem>
          <PaginationPrevious
            className={cn(
              'bg-tonal text-tonal-foreground',
              isFirst && 'pointer-events-none opacity-50'
            )}
            onClick={(e) => {
              e.preventDefault()
              if (!isFirst) updatePage(page - 1)
            }}
            href={!isFirst ? `?page=${page - 1}` : '#'}
            tabIndex={isFirst ? -1 : 0}
            aria-disabled={isFirst}
            aria-label="Previous Page"
          />
        </PaginationItem>

        {visiblePages.map((entry) =>
          typeof entry === 'string' ? (
            <PaginationItem key={`ellipsis-${entry}`}>
              <PaginationEllipsis />
            </PaginationItem>
          ) : (
            <PaginationItem key={entry}>
              <Button
                variant={entry === page ? 'default' : 'ghost'}
                size="icon"
                onClick={() => updatePage(entry)}
                aria-current={entry === page ? 'page' : undefined}
              >
                {entry}
              </Button>
            </PaginationItem>
          )
        )}

        <PaginationItem>
          <PaginationNext
            className={cn(
              'bg-tonal text-tonal-foreground',
              isLast && 'pointer-events-none opacity-50'
            )}
            onClick={(e) => {
              e.preventDefault()
              if (!isLast) updatePage(page + 1)
            }}
            href={!isLast ? `?page=${page + 1}` : '#'}
            tabIndex={isLast ? -1 : 0}
            aria-disabled={isLast}
            aria-label="Next Page"
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}
