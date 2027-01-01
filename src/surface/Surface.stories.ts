import { createRawSnippet } from 'svelte'

import type { Meta, StoryObj } from '@storybook/svelte-vite'

import SurfaceComponent from './Surface.svelte'
import type { SurfaceProps } from './types.js'

type SurfaceArgs = Pick<SurfaceProps, 'material' | 'radius'> & {
  controlledBackdrop: boolean
  title: string
}

const args: SurfaceArgs = {
  material: 'solid',
  radius: 'card',
  controlledBackdrop: false,
  title: '',
}

const meta: Meta = {
  title: 'Components/Surface',
  component: SurfaceComponent,
  parameters: { layout: 'centered', controls: { include: Object.keys(args) } },
  args,
  argTypes: {
    material: {
      control: 'select',
      options: ['solid', 'subtle', 'elevated', 'glass', 'glass-elevated'],
    },
    radius: {
      control: 'inline-radio',
      options: ['control', 'card', 'dialog', 'pill'],
    },
  },
  render(
    { material, radius, controlledBackdrop, title }: Partial<SurfaceArgs>,
    context,
  ) {
    const persian = context.globals.language === 'fa'
    const props: SurfaceProps = {
      material,
      radius,
      'data-backdrop': controlledBackdrop ? 'controlled' : undefined,
      'class': 'w-[min(20rem,calc(100vw-2rem))] p-card',
      'children': createRawSnippet(() => {
        return {
          render() {
            return '<div class="grid gap-controls"><h2 class="text-body font-semibold"></h2><p class="text-caption"><span></span> <bdi dir="ltr">DK-2048/A</bdi></p></div>'
          },
          setup(target) {
            target
              .querySelector('h2')
              ?.append(
                title?.trim() ||
                  (persian ? 'فضای کاری طراحی' : 'Design workspace'),
              )
            target.querySelector('span')?.append(persian ? 'شناسه' : 'ID')
          },
        }
      }),
    }

    return { Component: context.component, props }
  },
}

export default meta

export const Surface: StoryObj<SurfaceArgs> = {}
