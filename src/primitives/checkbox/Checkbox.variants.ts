import { cva } from 'class-variance-authority'

export const checkboxVariants = cva([
  'peer bg-card hairline-ring ring-foreground/20 inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-[4px] shadow-[0_1px_2px_rgb(0_0_0/0.05)] transition-[background-color,box-shadow] duration-150 outline-none',
  'focus-visible:ring-ring/25 data-invalid:ring-destructive/50 dark:bg-foreground/4 dark:ring-foreground/25 focus-visible:ring-[3px] data-disabled:cursor-not-allowed data-disabled:opacity-50',
  'data-checked:bg-primary data-checked:text-primary-foreground data-indeterminate:bg-primary data-indeterminate:text-primary-foreground',
  'data-checked:ring-(--ring-color) data-indeterminate:ring-(--ring-color)',
  'dark:data-checked:bg-primary dark:data-indeterminate:bg-primary dark:data-checked:ring-(--ring-color) dark:data-indeterminate:ring-(--ring-color)',
  '[--ring-color:color-mix(in_oklab,black_15%,var(--primary))] dark:[--ring-color:color-mix(in_oklab,white_15%,var(--primary))]',
  'dark:focus-visible:ring-ring/25',
])
