import type { Meta, StoryObj } from '@storybook/svelte-vite'

import TypeSample from './Typography.svelte'

const meta: Meta<typeof TypeSample> = {
  title: 'Tokens',
  component: TypeSample,
  parameters: { layout: 'centered', controls: { disable: true } },
  args: { persian: false },
  render(args, context) {
    return {
      Component: TypeSample,
      props: { ...args, persian: context.globals.language === 'fa' },
    }
  },
}

export default meta

export const Typography: StoryObj = {}
