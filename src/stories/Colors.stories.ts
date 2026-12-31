import type { Meta, StoryObj } from '@storybook/svelte-vite'

import Colors from './Colors.svelte'

const meta: Meta<typeof Colors> = {
  title: 'Tokens',
  component: Colors,
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  args: { persian: false },
  render(args, context) {
    return {
      Component: Colors,
      props: { ...args, persian: context.globals.language === 'fa' },
    }
  },
}

export default meta

export const ColorPalette: StoryObj = {}
