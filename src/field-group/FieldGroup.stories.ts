import { createRawSnippet, mount, unmount } from 'svelte'

import type { Meta, StoryObj } from '@storybook/svelte-vite'

import { fieldExample } from '../field/Field.stories.js'
import Field from '../field/Field.svelte'
import FieldGroupComponent from './FieldGroup.svelte'
import type { FieldGroupProps } from './types.js'

type GroupArgs = Pick<
  FieldGroupProps,
  'legend' | 'hint' | 'error' | 'disabled'
> & {
  showHint: boolean
  showError: boolean
}

function fields(labels: string[]): FieldGroupProps['children'] {
  return createRawSnippet(group => {
    return {
      render() {
        return '<div class="contents"></div>'
      },
      setup(target) {
        const components = labels.map(label => {
          return mount(Field, {
            target,
            props: {
              ...fieldExample({ label }),
              class: undefined,
              get disabled() {
                return group().disabled
              },
            },
          })
        })

        return () => {
          for (const component of components) {
            void unmount(component)
          }
        }
      },
    }
  })
}

const englishFields = fields(['Email', 'Phone number'])
const persianFields = fields(['ایمیل', 'شماره تلفن'])

const args: GroupArgs = {
  legend: '',
  hint: '',
  error: '',
  disabled: false,
  showHint: true,
  showError: false,
}

const meta: Meta = {
  title: 'Components/FieldGroup',
  component: FieldGroupComponent,
  parameters: { layout: 'centered', controls: { include: Object.keys(args) } },
  args,
  render(
    { legend, hint, error, disabled, showHint, showError }: Partial<GroupArgs>,
    context,
  ) {
    const persian = context.globals.language === 'fa'
    const props: FieldGroupProps = {
      class: 'w-[min(20rem,calc(100vw-2rem))]',
      legend: legend?.trim() || (persian ? 'اطلاعات تماس' : 'Contact details'),
      hint: showHint
        ? hint?.trim() ||
          (persian
            ? 'حداقل یک راه تماس وارد کنید.'
            : 'Enter at least one way to reach you.')
        : undefined,
      error: showError
        ? error?.trim() ||
          (persian
            ? 'ایمیل یا شماره تلفن را وارد کنید.'
            : 'Enter an email address or phone number.')
        : undefined,
      disabled,
      children: persian ? persianFields : englishFields,
    }

    return { Component: context.component, props }
  },
}

export default meta

export const FieldGroup: StoryObj<GroupArgs> = {}
