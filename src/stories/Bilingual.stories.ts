import type { Meta, StoryObj } from '@storybook/svelte-vite'

import BilingualSample from './Bilingual.svelte'

const meta: Meta<typeof BilingualSample> = {
  title: 'Tokens',
  component: BilingualSample,
  parameters: { layout: 'centered', controls: { include: ['title', 'url'] } },
  args: {
    persian: false,
    title: 'یادداشت‌های طراحی — Dook 2.0',
    url: 'https://example.org/design/workspace?version=2&view=notes#layout',
  },
  render(args, context) {
    return {
      Component: BilingualSample,
      props: { ...args, persian: context.globals.language === 'fa' },
    }
  },
}

export default meta

export const Bilingual: StoryObj = {}
