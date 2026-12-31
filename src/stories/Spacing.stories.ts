import type { Meta, StoryObj } from '@storybook/svelte-vite'

import SpacingSample from './Spacing.svelte'

const meta: Meta<typeof SpacingSample> = {
  title: 'Tokens',
  component: SpacingSample,
  parameters: { layout: 'centered', controls: { disable: true } },
  args: { persian: false },
  render(args, context) {
    return {
      Component: SpacingSample,
      props: { ...args, persian: context.globals.language === 'fa' },
    }
  },
}

export default meta

export const Spacing: StoryObj = {}
