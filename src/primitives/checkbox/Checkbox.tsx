import type { ReactElement } from 'react'

import { Checkbox as CheckboxPrimitive } from '@base-ui/react/checkbox'

import { cn } from '../../utils/cn'
import { icon } from '../../utils/icon'
import type {
  CheckboxIndicatorProps,
  CheckboxRootProps,
} from './Checkbox.types'
import { checkboxVariants } from './Checkbox.variants'

const MARK = cn(
  'relative flex items-center justify-center',
  'transition-[scale,opacity] duration-150 ease-(--ease-out-strong)',
  'data-starting-style:scale-60 data-starting-style:opacity-0',
  'data-ending-style:scale-60 data-ending-style:opacity-0 data-ending-style:duration-100',
)

const CHECK_GLYPH = cn(
  'size-3',
  'transition-[scale,opacity] duration-150 ease-(--ease-out-strong)',
  'in-data-indeterminate:scale-60 in-data-indeterminate:opacity-0',
)

const MINUS_GLYPH = cn(
  'absolute size-3 scale-60 opacity-0',
  'transition-[scale,opacity] duration-150 ease-(--ease-out-strong)',
  'in-data-indeterminate:scale-100 in-data-indeterminate:opacity-100',
)

export function CheckboxRoot({
  className,
  ...props
}: CheckboxRootProps): ReactElement {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(checkboxVariants(), className)}
      {...props}
    />
  )
}

export function CheckboxIndicator({
  className,
  children,
  ...props
}: CheckboxIndicatorProps): ReactElement {
  return (
    <CheckboxPrimitive.Indicator
      data-slot="checkbox-indicator"
      className={cn(MARK, className)}
      {...props}
    >
      {children ?? (
        <>
          <icon.Check strokeWidth={2.5} className={CHECK_GLYPH} />
          <icon.Minus strokeWidth={2.5} className={MINUS_GLYPH} />
        </>
      )}
    </CheckboxPrimitive.Indicator>
  )
}

export const Checkbox = {
  Root: CheckboxRoot,
  Indicator: CheckboxIndicator,
} as const
