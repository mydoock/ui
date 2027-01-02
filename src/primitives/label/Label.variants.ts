import { cva } from 'class-variance-authority'

export const labelVariants = cva([
  'flex select-none items-center gap-2 text-[13px] font-medium leading-none text-foreground',
  'peer-disabled:cursor-not-allowed peer-disabled:opacity-50 peer-data-disabled:cursor-not-allowed peer-data-disabled:opacity-50',
  'group-data-disabled:pointer-events-none group-data-disabled:opacity-50',
])
