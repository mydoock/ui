import { cva } from 'class-variance-authority'

export const toggleGroupItemVariants = cva(
  [
    'inline-flex shrink-0 cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap rounded-md text-[13px] font-medium text-muted-foreground outline-none',
    'transition-[color,background-color,box-shadow,scale] duration-150 ease-(--ease-out-strong) hover:bg-foreground/5 hover:text-foreground',
    'active:not-aria-[haspopup]:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100',
    'data-pressed:bg-foreground/[0.07] data-pressed:text-foreground',
    'focus-visible:ring-[3px] focus-visible:ring-ring/25 focus-visible:outline-2 focus-visible:outline-ring data-disabled:pointer-events-none data-disabled:opacity-50',
    'forced-colors:data-pressed:outline-2 forced-colors:data-pressed:outline-[Highlight]',
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      variant: {
        default: [],
        outline: [
          'bg-card shadow-[0_1px_2px_rgb(0_0_0/0.05)] hairline-ring ring-foreground/12 data-pressed:bg-foreground/5 dark:bg-foreground/4 dark:data-pressed:bg-foreground/9 dark:ring-foreground/15',
        ],
      },
      size: {
        sm: ['h-7 min-w-7 px-2'],
        default: ['h-8 min-w-8 px-2.5'],
        lg: ['h-9 min-w-9 px-3'],
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
)
