import type { Preview } from '@storybook/svelte-vite'

import './fonts.css'
import './utilities.css'

export const globalTypes: Preview['globalTypes'] = {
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

    root.lang = persian ? 'fa' : 'en'
    root.dir = persian ? 'rtl' : 'ltr'
    root.dataset.motion =
      context.globals.motion === 'reduce' ? 'reduce' : 'system'
    root.dataset.theme = context.globals.theme === 'dark' ? 'dark' : 'light'

    return story()
  },
]
