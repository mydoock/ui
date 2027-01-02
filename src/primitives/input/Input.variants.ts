import { cva } from 'class-variance-authority'

export const inputVariants = cva(
  [
    'w-full min-w-0 rounded-md border border-transparent bg-card text-base text-foreground',
    'shadow-[0_1px_2px_rgb(0_0_0/0.05)] hairline-ring ring-foreground/12 outline-none',
    'transition-[color,box-shadow,border-color] duration-150',
    'selection:bg-primary selection:text-primary-foreground placeholder:text-muted-foreground/75 md:text-[13px]',
    'in-data-[theme=dark]:bg-foreground/4 dark:in-data-[theme=system]:bg-foreground/4 in-data-[theme=dark]:ring-foreground/15 dark:in-data-[theme=system]:ring-foreground/15',
    'focus-visible:border-foreground/30 focus-visible:ring-[3px] focus-visible:ring-ring/25 in-data-[theme=dark]:focus-visible:border-foreground/25 dark:in-data-[theme=system]:focus-visible:border-foreground/25 in-data-[theme=dark]:focus-visible:ring-ring/25 dark:in-data-[theme=system]:focus-visible:ring-ring/25',
    'aria-invalid:border-destructive/60 aria-invalid:ring-destructive/20 in-data-[theme=dark]:aria-invalid:ring-destructive/40 dark:in-data-[theme=system]:aria-invalid:ring-destructive/40',
    'data-invalid:border-destructive/60 data-invalid:ring-destructive/20 in-data-[theme=dark]:data-invalid:ring-destructive/40 dark:in-data-[theme=system]:data-invalid:ring-destructive/40',
    'disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50',

    'file:me-2 file:inline-flex file:h-full file:border-0 file:bg-transparent file:text-[13px] file:font-medium file:text-foreground',
    '[&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none',
    'forced-colors:focus-visible:outline-2 forced-colors:focus-visible:outline-offset-2',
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
