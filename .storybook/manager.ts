import { addons } from 'storybook/manager-api'
import { create } from 'storybook/theming'

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'Dook UI',
    brandImage: './dook.png',
    brandUrl: './',
    brandTarget: '_self',
    colorPrimary: '#78432f',
    colorSecondary: '#24665c',
    appBg: '#fffaf3',
    barSelectedColor: '#78432f',
  }),
})
