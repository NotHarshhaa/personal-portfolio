'use client'

import { Slider } from 'radix-ui'

/** Discrete Material 3 slider: thick track, bar handle with a gap, a dot for each stop. */
export function StepSlider({
  label,
  steps,
  value,
  valueText,
  onChange
}: {
  label: string
  steps: number
  value: number
  valueText: string
  onChange: (value: number) => void
}) {
  return (
    <Slider.Root
      min={0}
      max={steps - 1}
      step={1}
      value={[value]}
      onValueChange={([next]) => onChange(next ?? 0)}
      className="relative flex h-11 w-full touch-none items-center select-none"
    >
      <Slider.Track className="relative h-4 grow overflow-hidden rounded-full bg-primary/24">
        <Slider.Range className="absolute h-full bg-primary" />
        <span aria-hidden className="absolute inset-x-1.5 inset-y-0 flex items-center justify-between">
          {Array.from({ length: steps }, (_, index) => (
            <span
              key={index}
              className={
                index < value
                  ? 'size-1 rounded-full bg-primary-foreground'
                  : 'size-1 rounded-full bg-primary'
              }
            />
          ))}
        </span>
      </Slider.Track>
      <Slider.Thumb
        aria-label={label}
        aria-valuetext={valueText}
        className="block h-11 w-1 cursor-grab rounded-full bg-primary ring-6 ring-tertiary-container transition-[width] active:w-0.5"
      />
    </Slider.Root>
  )
}
