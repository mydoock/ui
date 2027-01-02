import type { Preview } from '@storybook/react-vite'

import {
  defaultTheme,
  languageAttributes,
  neutralFamilies,
  themeColors,
  themeRadii,
} from '../src/index'
import './fonts.css'
import './utilities.css'

export const globalTypes: Preview['globalTypes'] = {
  color: {
    toolbar: {
      icon: 'paintbrush',
      dynamicTitle: true,
      items: [...themeColors],
    },
  },
  family: { toolbar: { dynamicTitle: true, items: [...neutralFamilies] } },
  radius: { toolbar: { dynamicTitle: true, items: [...themeRadii] } },
  language: {
    description: 'Language',
    toolbar: {
      icon: 'globe',
      dynamicTitle: true,
      items: [
        { value: 'fa', title: 'Persian' },
        { value: 'en', title: 'English' },
      ],
    },
  },
  motion: {
    description: 'Dook motion preference',
    toolbar: {
      icon: 'timer',
      dynamicTitle: true,
      items: [
        { value: 'system', title: 'System' },
        { value: 'reduce', title: 'Reduced' },
      ],
    },
  },
  theme: {
    description: 'Theme',
    toolbar: {
      icon: 'paintbrush',
      dynamicTitle: true,
      items: [
        { value: 'light', title: 'Light' },
        { value: 'dark', title: 'Dark' },
      ],
    },
  },
}

export const initialGlobals = {
  ...defaultTheme,
  language: 'en',
  theme: 'dark',
  motion: 'system',
}

export const parameters = {
  layout: 'centered',
  a11y: { test: 'error' },
  backgrounds: { disable: true },
}

export const decorators: Preview['decorators'] = [
  (story, context) => {
    const root = document.documentElement
    const persian = context.globals.language === 'fa'

    root.dataset.color = String(context.globals.color)
    root.dataset.family = String(context.globals.family)
    root.dataset.radius = String(context.globals.radius)
    Object.assign(root, languageAttributes(persian ? 'fa' : 'en'))
    root.dataset.motion =
      context.globals.motion === 'reduce' ? 'reduce' : 'system'
    root.dataset.theme = context.globals.theme === 'dark' ? 'dark' : 'light'

    return story()
  },
]
