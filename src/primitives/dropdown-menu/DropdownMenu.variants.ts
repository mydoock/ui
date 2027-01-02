import { cva } from 'class-variance-authority'

import { cn } from '../../utils/cn'

export const MENU_POPUP = cn(
  'surface-raised max-h-(--available-height) min-w-48 overflow-y-auto rounded-xl p-1 outline-none',
  'origin-(--transform-origin) transition-[opacity,scale] duration-150 ease-(--ease-out-strong) data-ending-style:duration-100 data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0 forced-colors:outline',
)

export const menuItem = cva(
  [
    'relative flex h-8 w-full cursor-default select-none items-center gap-2.5 rounded-md px-2 text-[13px] outline-none forced-colors:data-highlighted:outline',
    'data-disabled:pointer-events-none data-disabled:opacity-50',
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground",
  ],
  {
    variants: {
      variant: {
        default: ['text-foreground data-highlighted:bg-foreground/5'],
        destructive: [
          "text-destructive-ink data-highlighted:bg-destructive/10 [&_svg:not([class*='text-'])]:text-destructive-ink",
        ],
      },
    },
    defaultVariants: { variant: 'default' },
  },
)

export const MENU_LABEL = cn(
  'px-2 py-1.5 text-xs font-medium text-muted-foreground',
)

export const MENU_SEPARATOR = cn('-mx-1 my-1 h-(--hairline) bg-border')

export const MENU_SHORTCUT = cn(
  'ms-auto text-xs tabular-nums tracking-normal text-muted-foreground',
)
