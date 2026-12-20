'use client'

import { Check } from 'lucide-react'
import { Switch as SwitchPrimitive } from 'radix-ui'

/** Labelled switch. The handle grows and gains a check when it is on. */
export function Switch({
  label,
  checked,
  onCheckedChange
}: {
  label: string
  checked: boolean
  onCheckedChange: (checked: boolean) => void
}) {
  return (
    <label className="inline-flex min-h-12 cursor-pointer items-center gap-3 text-label-lg font-medium">
      <SwitchPrimitive.Root
        checked={checked}
        onCheckedChange={onCheckedChange}
        className="group/switch inline-flex h-8 w-13 shrink-0 items-center rounded-full border-2 border-input bg-muted transition-colors duration-200 data-[state=checked]:border-primary data-[state=checked]:bg-primary"
      >
        <SwitchPrimitive.Thumb className="grid size-4 translate-x-1.5 place-items-center rounded-full bg-input text-primary transition-[translate,width,height,background-color] duration-300 ease-(--ease-spring) group-active/switch:size-7 data-[state=checked]:size-6 data-[state=checked]:translate-x-5.5 data-[state=checked]:bg-primary-foreground">
          <Check aria-hidden className="hidden size-4 group-data-[state=checked]/switch:block" />
        </SwitchPrimitive.Thumb>
      </SwitchPrimitive.Root>
      {label}
    </label>
  )
}
