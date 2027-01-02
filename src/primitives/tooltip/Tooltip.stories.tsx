import type { Meta, StoryObj } from '@storybook/react-vite'

import { ArchiveIcon, LinkIcon, PinIcon } from '../../utils/icon'
import { Button } from '../button/Button'
import {
  Tooltip as Tip,
  TOOLTIP_GLIDE_CLOSE_DELAY,
  useTooltipHandle,
} from './Tooltip'

const meta = {
  title: 'Primitives',
  component: Tip.Content,
  parameters: { layout: 'centered' },
  args: { glide: true, side: 'top' },
  argTypes: {
    glide: {
      description: 'Move and resize the shared tooltip between triggers.',
      control: 'boolean',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
    side: {
      description: 'Preferred side of the trigger.',
      control: 'select',
      options: ['top', 'bottom', 'left', 'right'],
      table: { type: { summary: 'Side' }, defaultValue: { summary: 'top' } },
    },
  },
} satisfies Meta<typeof Tip.Content>

export default meta

export const Tooltip: StoryObj<typeof meta> = {
  render: function Preview(args, { globals }) {
    const handle = useTooltipHandle<string>()
    const persian = globals.language === 'fa'
    const actions = [
      { Icon: LinkIcon, label: persian ? 'کپی پیوند' : 'Copy link' },
      {
        Icon: PinIcon,
        label: persian ? 'سنجاق به نوار کناری' : 'Pin to sidebar',
      },
      {
        Icon: ArchiveIcon,
        label: persian ? 'بایگانی پروژه' : 'Archive project',
      },
    ]

    return (
      <Tip.Provider>
        <div className="flex gap-1">
          {actions.map(({ Icon, label }, index) => {
            return (
              <Tip.Trigger
                key={index}
                handle={handle}
                payload={label}
                aria-label={label}
                closeDelay={TOOLTIP_GLIDE_CLOSE_DELAY}
                render={
                  <Button variant="ghost" size="icon" className="rounded-md" />
                }
              >
                <Icon />
              </Tip.Trigger>
            )
          })}
        </div>
        <Tip.Root handle={handle}>
          {({ payload }) => {
            return <Tip.Content {...args}>{payload}</Tip.Content>
          }}
        </Tip.Root>
      </Tip.Provider>
    )
  },
}
