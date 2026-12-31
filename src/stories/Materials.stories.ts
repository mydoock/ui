import type { Meta, StoryObj } from '@storybook/svelte-vite'

import MaterialsSample from './Materials.svelte'

const meta: Meta<typeof MaterialsSample> = {
  title: 'Tokens',
  component: MaterialsSample,
  parameters: { layout: 'centered', controls: { disable: true } },
  args: { persian: false },
  render(args, context) {
    return {
      Component: MaterialsSample,
      props: { ...args, persian: context.globals.language === 'fa' },
    }
  },
}

export default meta

export const Materials: StoryObj = {}
