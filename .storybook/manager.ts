import { addons } from 'storybook/manager-api'
import { create } from 'storybook/theming'

import './fonts.css'

const fontBase = '"Nunito Sans", "Estedad", sans-serif'

const managerThemes = {
  light: create({
    base: 'light',
    brandTitle: 'Dook UI',
    brandImage: './dook.png',
    brandUrl: './',
    brandTarget: '_self',
    fontBase,
  }),
  dark: create({
    base: 'dark',
    brandTitle: 'Dook UI',
    brandImage: './dook.png',
    brandUrl: './',
    brandTarget: '_self',
    fontBase,
  }),
}

function setManagerTheme(theme: 'light' | 'dark') {
  addons.setConfig({ theme: managerThemes[theme] })
}

setManagerTheme('dark')

void addons.ready().then(channel => {
  channel.on('globalsUpdated', (event: { globals: { theme?: string } }) => {
    setManagerTheme(event.globals.theme === 'dark' ? 'dark' : 'light')
  })
})
