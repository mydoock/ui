import type { ReactElement } from 'react'

import { Radio } from '@base-ui/react/radio'
import { RadioGroup as RadioGroupPrimitive } from '@base-ui/react/radio-group'

import { cn } from '../../utils/cn'
import type { RadioGroupItemProps, RadioGroupProps } from './RadioGroup.types'
import { radioGroupItemVariants } from './RadioGroup.variants'

export function RadioGroup<Value = string>({
  className,
  ...props
}: RadioGroupProps<Value>): ReactElement {
  return (
    <RadioGroupPrimitive
      data-slot="radio-group"
      className={cn('grid gap-3', className)}
      {...props}
    />
  )
}

export function RadioGroupItem({
  className,
  ...props
}: RadioGroupItemProps): ReactElement {
  return (
    <Radio.Root
      data-slot="radio-group-item"
      className={cn(radioGroupItemVariants(), className)}
      {...props}
    >
      <Radio.Indicator
        data-slot="radio-group-indicator"
        className="size-1.5 rounded-full bg-primary-foreground forced-colors:bg-[CanvasText] forced-colors:forced-color-adjust-none transition-[scale,opacity] duration-150 ease-(--ease-out-strong) data-ending-style:scale-60 data-ending-style:opacity-0 data-ending-style:duration-100 data-starting-style:scale-60 data-starting-style:opacity-0"
      />
    </Radio.Root>
  )
}
