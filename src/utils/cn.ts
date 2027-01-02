import { type ClassValue, clsx } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

/** Merges Tailwind classes while preserving Dook's custom theme utilities. */
const mergeClasses = extendTailwindMerge({
  extend: {
    classGroups: {
      'border-w': ['hairline-border'],
      'border-w-b': ['hairline-b'],
      'border-w-t': ['hairline-t'],
      'border-w-l': ['hairline-l'],
      'border-w-r': ['hairline-r'],
      'border-w-x': ['hairline-x'],
      'border-w-y': ['hairline-y'],
      'divide-y': ['hairline-divide-y'],
      'divide-x': ['hairline-divide-x'],
      'ring-w': ['hairline-ring'],
      'rounded': ['rounded-theme'],
    },
  },
})

export function cn(...inputs: ClassValue[]): string {
  const classes = clsx(inputs)

  return mergeClasses(classes)
}
