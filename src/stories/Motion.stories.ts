import type { Meta, StoryObj } from '@storybook/svelte-vite'

import MotionSample from './Motion.svelte'

const meta: Meta<typeof MotionSample> = {
  title: 'Tokens',
  component: MotionSample,
  parameters: { layout: 'centered', controls: { disable: true } },
  args: { persian: false },
  render(args, context) {
    return {
      Component: MotionSample,
      props: { ...args, persian: context.globals.language === 'fa' },
    }
  },
}

export default meta

export const Motion: StoryObj = {}
