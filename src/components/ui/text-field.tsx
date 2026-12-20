import type { ComponentProps, ReactNode } from 'react'
import { CircleAlert } from 'lucide-react'
import { cn } from '@/lib/utils'

type TextFieldProps = {
  id: string
  label: string
  error?: string
  /** Supporting text on the right, such as a character count */
  counter?: ReactNode
} & (
  | ({ multiline?: false } & ComponentProps<'input'>)
  | ({ multiline: true } & ComponentProps<'textarea'>)
)

/** Outlined text field whose label rests inside and floats onto the outline. */
export function TextField({ id, label, error, counter, className, ...props }: TextFieldProps) {
  const shared = {
    id,
    // The label sits where a placeholder would; a blank one drives :placeholder-shown
    placeholder: ' ',
    'aria-invalid': !!error,
    'aria-describedby': error ? `${id}-error` : undefined
  }
  const fieldClass =
    'peer w-full min-w-0 rounded-md border border-input bg-transparent px-4 text-base caret-primary outline-none transition-[border-color,box-shadow] hover:border-foreground focus:border-primary focus:shadow-[inset_0_0_0_1px_var(--primary)] focus-visible:outline-none aria-invalid:border-destructive aria-invalid:focus:shadow-[inset_0_0_0_1px_var(--destructive)]'

  let control: ReactNode
  if (props.multiline) {
    const { multiline: _, ...rest } = props
    control = (
      <textarea
        {...rest}
        {...shared}
        className={cn(fieldClass, 'field-sizing-content min-h-40 resize-none py-4')}
      />
    )
  } else {
    const { multiline: _, ...rest } = props
    control = <input {...rest} {...shared} className={cn(fieldClass, 'h-14', error && 'pr-12')} />
  }

  return (
    <div className={cn('min-w-0', className)}>
      <div className="relative">
        {control}
        <label
          htmlFor={id}
          className="pointer-events-none absolute -top-2 left-3 bg-card px-1 text-label-md text-muted-foreground transition-[top,font-size,color] duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-hover:text-foreground peer-focus:-top-2 peer-focus:text-label-md peer-focus:text-primary peer-aria-invalid:text-destructive"
        >
          {label}
          {props.required && ' *'}
        </label>
        {error && (
          <CircleAlert aria-hidden className="absolute top-4 right-4 size-6 text-destructive" />
        )}
      </div>
      {(error || counter) && (
        <div className="mt-1 flex justify-between gap-4 px-4 text-label-md text-muted-foreground">
          {error ? (
            <p id={`${id}-error`} role="alert" className="text-destructive">
              {error}
            </p>
          ) : (
            <span />
          )}
          {counter && <span className="tabular-nums">{counter}</span>}
        </div>
      )}
    </div>
  )
}
