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
  'custom',
] as const

export const neutralFamilies = ['zinc', 'slate', 'stone'] as const

export const themeRadii = ['0', '0.375rem', '0.625rem', '1rem'] as const

export type ThemeColor = (typeof themeColors)[number]

export type NeutralFamily = (typeof neutralFamilies)[number]

export type ThemeRadius = (typeof themeRadii)[number]

export interface ThemeSettings {
  color: ThemeColor
  family: NeutralFamily
  radius: ThemeRadius
  customColor?: string
}

export const defaultTheme: Readonly<ThemeSettings> = {
  color: 'neutral',
  family: 'zinc',
  radius: '0.625rem',
}

const CUSTOM_COLOR_PATTERN = /^#[\da-f]{6}$/i

export function applyTheme(
  settings: ThemeSettings,
  root: HTMLElement = document.documentElement,
): void {
  if (!themeColors.includes(settings.color)) {
    throw new TypeError(`Unsupported theme color: ${settings.color}`)
  }

  if (!neutralFamilies.includes(settings.family)) {
    throw new TypeError(`Unsupported neutral family: ${settings.family}`)
  }

  if (!themeRadii.includes(settings.radius)) {
    throw new TypeError(`Unsupported theme radius: ${settings.radius}`)
  }

  if (settings.color === 'custom') {
    if (
      !settings.customColor ||
      !CUSTOM_COLOR_PATTERN.test(settings.customColor)
    ) {
      throw new TypeError('Custom theme color must be a six digit hex value')
    }

    root.style.setProperty('--custom-color', settings.customColor)
  } else {
    root.style.removeProperty('--custom-color')
  }

  root.dataset.color = settings.color
  root.dataset.family = settings.family
  root.dataset.radius = settings.radius
}

export const theme = Object.freeze({
  applyTheme,
  defaultTheme,
  neutralFamilies,
  themeColors,
  themeRadii,
})
