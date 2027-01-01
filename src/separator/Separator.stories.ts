import { createRawSnippet, mount, unmount } from 'svelte'

import type { Meta, StoryObj } from '@storybook/svelte-vite'

import Surface from '../surface/Surface.svelte'
import SeparatorComponent from './Separator.svelte'
import type { SeparatorProps } from './types.js'

type SeparatorArgs = Pick<SeparatorProps, 'orientation' | 'decorative'>

const args: SeparatorArgs = { orientation: 'horizontal', decorative: false }

const meta: Meta = {
  title: 'Components/Separator',
  component: Surface,
  parameters: { layout: 'centered', controls: { include: Object.keys(args) } },
  args,
  argTypes: {
    orientation: {
      control: 'inline-radio',
      options: ['horizontal', 'vertical'],
    },
  },
  render({ orientation, decorative }: SeparatorArgs, context) {
    const persian = context.globals.language === 'fa'

    return {
      Component: context.component,
      props: {
        class: 'w-[min(20rem,calc(100vw-2rem))] p-card',
        children: createRawSnippet(() => {
          return {
            render() {
              return '<div class="flex gap-controls text-body"></div>'
            },
            setup(target) {
              target.classList.toggle('flex-col', orientation !== 'vertical')
              target.append(persian ? 'فضای شخصی' : 'Personal space')

              const separator = mount(SeparatorComponent, {
                target,
                props: { orientation, decorative },
              })

              target.append(persian ? 'فضای تیمی' : 'Team space')

              return () => {
                void unmount(separator)
              }
            },
          }
        }),
      },
    }
  },
}

export default meta

export const Separator: StoryObj<SeparatorArgs> = {}
