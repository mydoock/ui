import type { Preview } from '@storybook/svelte-vite'

import '../src/lib/styles.css'
import './utilities.css'

export const globalTypes: Preview['globalTypes'] = {
  language: {
    description: 'Language',
    toolbar: {
      icon: 'globe',
      dynamicTitle: true,
      items: [
        { value: 'fa', title: 'فارسی' },
        { value: 'en', title: 'English' },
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

export const initialGlobals = { language: 'fa', theme: 'light' }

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
    root.dataset.theme = context.globals.theme === 'dark' ? 'dark' : 'light'

    return story()
  },
]
