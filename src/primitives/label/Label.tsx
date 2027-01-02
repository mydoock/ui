import type { ReactElement } from 'react'

import { cn } from '../../utils/cn'
import type { LabelProps } from './Label.types'
import { labelVariants } from './Label.variants'

export function Label({ className, ...props }: LabelProps): ReactElement {
  return (
    // oxlint-disable-next-line jsx-a11y/label-has-associated-control
    <label
      data-slot="label"
      className={cn(labelVariants(), className)}
      {...props}
    />
  )
}
