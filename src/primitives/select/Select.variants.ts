import { cva } from 'class-variance-authority'

import { controlClasses } from '../../utils/shared-styles/control'

export const selectTriggerVariants = cva(
  [
    controlClasses,
    'data-popup-open:border-foreground/30 data-placeholder:text-muted-foreground/75 flex cursor-pointer items-center justify-between gap-2 text-start',
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    'motion-reduce:transition-none in-data-[motion=reduce]:transition-none',
  ],
  {
    variants: {
      size: {
        sm: ['h-7 px-2 text-xs md:text-xs'],
        default: ['h-8 px-2.5'],
        lg: ['h-9 px-3'],
      },
    },
  },
)
