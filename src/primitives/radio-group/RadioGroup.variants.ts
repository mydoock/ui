import { cva } from 'class-variance-authority'

export const radioGroupItemVariants = cva([
  'peer bg-card ring-(length:--hairline) ring-foreground/20 relative inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-full shadow-[0_1px_2px_rgb(0_0_0/0.05)] transition-[background-color,box-shadow] duration-150 outline-none',
  'before:absolute before:-inset-1 forced-colors:outline forced-colors:focus-visible:outline-2',
  'focus-visible:ring-ring/25 dark:bg-foreground/4 dark:ring-foreground/25 focus-visible:ring-[3px] data-disabled:cursor-not-allowed data-disabled:opacity-50',
  'data-checked:bg-primary data-checked:ring-(--ring-color)',
  'dark:data-checked:bg-primary dark:data-checked:ring-(--ring-color) dark:focus-visible:ring-ring/25',
  '[--ring-color:color-mix(in_oklab,black_15%,var(--primary))] dark:[--ring-color:color-mix(in_oklab,white_15%,var(--primary))]',
])
