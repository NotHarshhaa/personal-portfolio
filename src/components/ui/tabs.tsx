'use client'

import type { ComponentProps } from 'react'
import { Tabs as TabsPrimitive } from 'radix-ui'
import { cn } from '@/lib/utils'

export const Tabs = TabsPrimitive.Root
export const TabsContent = TabsPrimitive.Content

export function TabsList({ className, ...props }: ComponentProps<typeof TabsPrimitive.List>) {
  return (
    <TabsPrimitive.List
      className={cn('no-scrollbar flex overflow-x-auto border-b border-border', className)}
      {...props}
    />
  )
}

/** Primary tab. The indicator is as wide as the label, with rounded top corners. */
export function TabsTrigger({
  className,
  children,
  ...props
}: ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      className={cn(
        'state-layer group/tab inline-flex min-h-12 shrink-0 grow justify-center px-4 text-label-lg font-medium whitespace-nowrap text-muted-foreground focus-visible:-outline-offset-4 data-[state=active]:text-primary',
        className
      )}
      {...props}
    >
      <span className="relative flex items-center gap-2 before:absolute before:inset-x-0 before:bottom-0 before:h-[3px] before:scale-x-0 before:rounded-t-full before:bg-primary before:transition-[scale] before:duration-300 group-data-[state=active]/tab:before:scale-x-100">
        {children}
      </span>
    </TabsPrimitive.Trigger>
  )
}
