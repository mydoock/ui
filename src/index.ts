export const themeColors = [
  'neutral',
  'indigo',
  'ocean',
  'lagoon',
  'forest',
  'ember',
  'rose',
  'plum',
  'graphite',
  'sand',
] as const

export const neutralFamilies = ['zinc', 'slate', 'stone'] as const

export const themeRadii = ['0', '0.375rem', '0.625rem', '1rem'] as const

export const defaultTheme = {
  color: 'neutral',
  family: 'zinc',
  radius: '0.625rem',
} as const

export { usePrefersReducedMotion } from './motion/use-prefers-reduced-motion'

export { languageAttributes } from './bilingual/language'
