import type { Meta, StoryObj } from '@storybook/svelte-vite'

import Example from './DialogExample.svelte'

const meta: Meta<typeof Example> = {
  title: 'Components/Dialog',
  component: Example,
  args: { persian: false, title: '', content: '' },
  argTypes: { persian: { table: { disable: true } } },
  render(args, context) {
    return {
      Component: Example,
      props: { ...args, persian: context.globals.language === 'fa' },
    }
  },
}

export default meta

export const Dialog: StoryObj = {}
