import type { Meta, StoryObj } from '@storybook/svelte-vite'

import Colors from './Colors.svelte'

const meta = {
  title: 'Tokens/Colors',
  component: Colors,
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  args: { persian: false },
  render(args, context) {
    return {
      Component: Colors,
      props: { ...args, persian: context.globals.language === 'fa' },
    }
  },
} satisfies Meta<typeof Colors>

export default meta

export const Palette: StoryObj<typeof meta> = {}
