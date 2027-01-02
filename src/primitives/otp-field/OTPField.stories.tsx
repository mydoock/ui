import { useId } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'

import { Label } from '../label/Label'
import { OTPField as Code } from './OTPField'

const meta = {
  id: 'primitives-otp-field',
  title: 'Primitives',
  component: Code.Root,
  args: { length: 4, disabled: false },
  argTypes: {
    length: { control: false },
    disabled: {
      control: 'boolean',
      description: 'Disables all four inputs.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
  },
  render: function VerificationCode(args, { globals }) {
    const id = useId()
    const persian = globals.language === 'fa'

    return (
      <div className="flex flex-col gap-1.5">
        <Label htmlFor={id}>{persian ? 'کد تأیید' : 'Verification code'}</Label>
        <Code.Root {...args} id={id} dir="ltr" aria-describedby={id + '-hint'}>
          <Code.Input />
          <Code.Input
            aria-label={persian ? 'نویسهٔ ۲ از ۴' : 'Character 2 of 4'}
          />
          <Code.Separator />
          <Code.Input
            aria-label={persian ? 'نویسهٔ ۳ از ۴' : 'Character 3 of 4'}
          />
          <Code.Input
            aria-label={persian ? 'نویسهٔ ۴ از ۴' : 'Character 4 of 4'}
          />
        </Code.Root>
        <p id={id + '-hint'} className="text-xs text-muted-foreground">
          {persian ? 'کد را فرستادیم به ' : 'We sent it to '}
          <bdi>lena@example.com</bdi>
        </p>
      </div>
    )
  },
} satisfies Meta<typeof Code.Root>

export default meta

type Story = StoryObj<typeof meta>

export const OTPField: Story = {}
