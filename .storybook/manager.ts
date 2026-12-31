import { addons } from 'storybook/manager-api'
import { create } from 'storybook/theming'

import './fonts.css'

const fontBase = '"Nunito Sans Variable", "Estedad Variable", sans-serif'

const managerThemes = {
  light: create({
    base: 'light',
    brandTitle: 'Dook UI',
    brandImage: './dook.png',
    brandUrl: './',
    brandTarget: '_self',
    fontBase,
    colorPrimary: '#000000',
    colorSecondary: '#000000',
    appBg: '#fafafa',
    appContentBg: '#ffffff',
    appBorderColor: '#d1d5db',
    barBg: '#f3f4f6',
    barSelectedColor: '#000000',
    barTextColor: '#3f4650',
    textColor: '#0e1115',
  }),
  dark: create({
    base: 'dark',
    brandTitle: 'Dook UI',
    brandImage: './dook.png',
    brandUrl: './',
    brandTarget: '_self',
    fontBase,
    colorPrimary: '#ffffff',
    appBg: '#0e1115',
    appContentBg: '#171b20',
    appBorderColor: '#2a3038',
    barBg: '#000000',
    barSelectedColor: '#ffffff',
    barTextColor: '#d1d5db',
    colorSecondary: '#767676',
    textColor: '#fafafa',
    textInverseColor: '#0e1115',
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
