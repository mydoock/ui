import type { Meta, StoryObj } from '@storybook/svelte-vite'

import FocusSample from './Focus.svelte'

const meta: Meta<typeof FocusSample> = {
  title: 'Tokens',
  component: FocusSample,
  parameters: { layout: 'centered', controls: { disable: true } },
  args: { persian: false },
  render(args, context) {
    return {
      Component: FocusSample,
      props: { ...args, persian: context.globals.language === 'fa' },
    }
  },
}

export default meta

export const Focus: StoryObj = {}
