import type { Meta, StoryObj } from '@storybook/react-vite'

import { Input } from '../input/Input'
import { Field as Group } from './Field'

const meta = {
  id: 'primitives-field',
  title: 'Primitives',
  component: Group.Root,
  parameters: { layout: 'centered' },
  args: { disabled: false, invalid: true },
  argTypes: {
    disabled: {
      control: 'boolean',
      description: 'Disables both fields.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    invalid: {
      control: 'boolean',
      description: 'Marks the workspace URL as invalid.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
  },
  render: ({ disabled, invalid }, { globals }) => {
    const persian = globals.language === 'fa'

    return (
      <div className="flex w-80 max-w-full flex-col gap-5">
        <Group.Root disabled={disabled}>
          <Group.Label>{persian ? 'ایمیل' : 'Email'}</Group.Label>
          <Input type="email" placeholder="you@example.com" dir="ltr" />
          <Group.Description>
            {persian
              ? 'کد ورود را به این نشانی می‌فرستیم.'
              : 'We send the sign-in code to this address.'}
          </Group.Description>
        </Group.Root>
        <Group.Root disabled={disabled} invalid={invalid}>
          <Group.Label>
            {persian ? 'نشانی فضای کاری' : 'Workspace URL'}
          </Group.Label>
          <Input defaultValue="my workspace" dir="ltr" />
          <Group.Error match={invalid}>
            {persian
              ? 'فقط از حروف، اعداد و خط تیره استفاده کنید.'
              : 'Use letters, numbers and dashes only.'}
          </Group.Error>
        </Group.Root>
      </div>
    )
  },
} satisfies Meta<typeof Group.Root>

export default meta

export const Field: StoryObj<typeof meta> = {}
