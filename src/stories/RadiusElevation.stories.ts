import type { Meta, StoryObj } from '@storybook/svelte-vite'

import RadiusElevationSample from './RadiusElevation.svelte'

const meta: Meta<typeof RadiusElevationSample> = {
  title: 'Tokens',
  component: RadiusElevationSample,
  parameters: { layout: 'centered', controls: { disable: true } },
  args: { persian: false },
  render(args, context) {
    return {
      Component: RadiusElevationSample,
      props: { ...args, persian: context.globals.language === 'fa' },
    }
  },
}

export default meta

export const RadiusElevation: StoryObj = {}
