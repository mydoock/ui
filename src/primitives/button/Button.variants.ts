import { cva } from 'class-variance-authority'

export const buttonVariants = cva(
  [
    'group/button relative inline-flex shrink-0 cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium',
    'outline-none transition-[color,background-color,box-shadow,scale] duration-150 ease-(--ease-out-strong)',
    'focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
    'active:not-aria-[haspopup]:scale-[0.97]',
    'disabled:pointer-events-none disabled:opacity-50 data-disabled:pointer-events-none data-disabled:opacity-50',
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      variant: {
        default: [
          'bg-primary text-primary-foreground hover:bg-primary/90',
          'shadow-[0_1px_2px_rgb(0_0_0/0.14),inset_0_1px_0_rgb(255_255_255/0.12)]',
          'hairline-ring ring-(--ring-color) [--ring-color:color-mix(in_oklab,black_18%,var(--primary))]',
          'dark:[--ring-color:color-mix(in_oklab,white_15%,var(--primary))]',
        ],
        destructive: [
          'bg-destructive text-destructive-foreground hover:bg-destructive/90',
          'shadow-[0_1px_2px_rgb(0_0_0/0.14),inset_0_1px_0_rgb(255_255_255/0.12)]',
          'hairline-ring ring-(--ring-color) [--ring-color:color-mix(in_oklab,black_18%,var(--destructive))]',
          'dark:[--ring-color:color-mix(in_oklab,white_15%,var(--destructive))]',
        ],
        outline: [
          'bg-card text-foreground shadow-[0_1px_2px_rgb(0_0_0/0.05)] hairline-ring ring-foreground/12',
          'hover:bg-foreground/3 data-popup-open:bg-foreground/4 aria-expanded:bg-foreground/4',
          'dark:bg-foreground/4 dark:ring-foreground/15 dark:hover:bg-foreground/[0.07] dark:data-popup-open:bg-foreground/8 dark:aria-expanded:bg-foreground/8 dark:focus-visible:ring-ring',
        ],
        secondary: 'bg-foreground/6 text-foreground hover:bg-foreground/9',
        ghost:
          'rounded-theme hover:bg-foreground/5 hover:text-foreground data-popup-open:bg-foreground/5 aria-expanded:bg-foreground/5',
        link: 'rounded-theme text-primary-ink underline-offset-4 hover:underline',
      },
      size: {
        'sm': 'h-7 rounded-full px-2.5 text-xs',
        'default': 'h-8 rounded-theme px-3.5 text-[13px]',
        'lg': 'h-9 rounded-theme px-4 text-[13px]',
        'icon-sm': 'size-7 rounded-full',
        'icon': 'size-8 rounded-full',
        'icon-lg': 'size-9 rounded-full',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)
