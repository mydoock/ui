import { cva } from 'class-variance-authority'

import { controlClasses } from '../../utils/shared-styles/control'

export const inputVariants = cva(
  [
    controlClasses,
    'file:me-2 file:inline-flex file:h-full file:border-0 file:bg-transparent file:text-[13px] file:font-medium file:text-foreground',
    '[&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none',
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
