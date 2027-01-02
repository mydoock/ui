import { DirectionProvider } from '@base-ui/react/direction-provider'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'

import { ToggleGroup as Group } from './ToggleGroup'
import type { ToggleGroupRootProps } from './ToggleGroup.types'

type Args = Pick<
  ToggleGroupRootProps,
  'value' | 'size' | 'travel' | 'disabled' | 'orientation'
>

const meta = {
  title: 'Primitives',
  parameters: { layout: 'centered' },
  args: {
    value: ['list'],
    size: 'default',
    travel: true,
    disabled: false,
    orientation: 'horizontal',
  },
  argTypes: {
    value: {
      description: 'Pressed view',
      control: 'check',
      options: ['list', 'board', 'timeline'],
      table: {
        type: { summary: 'string[]' },
        defaultValue: { summary: '[list]' },
      },
    },
    size: {
      description: 'Item height',
      control: 'select',
      options: ['sm', 'default', 'lg'],
      table: {
        type: { summary: 'sm | default | lg' },
        defaultValue: { summary: 'default' },
      },
    },
    travel: {
      description: 'Move the selection indicator',
      control: 'boolean',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
    disabled: {
      description: 'Disable both groups',
      control: 'boolean',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    orientation: {
      description: 'Layout and arrow key direction',
      control: 'radio',
      options: ['horizontal', 'vertical'],
      table: {
        type: { summary: 'horizontal | vertical' },
        defaultValue: { summary: 'horizontal' },
      },
    },
  },
  render: function Render(args, context) {
    const [, updateArgs] = useArgs<Args>()
    const persian = context.globals.language === 'fa'

    return (
      <DirectionProvider direction={persian ? 'rtl' : 'ltr'}>
        <div className="flex flex-col items-center gap-4">
          <Group.Root
            {...args}
            aria-label={persian ? 'نما' : 'View'}
            onValueChange={value => {
              updateArgs({ value })
            }}
          >
            <Group.Item value="list">{persian ? 'فهرست' : 'List'}</Group.Item>
            <Group.Item value="board">{persian ? 'تابلو' : 'Board'}</Group.Item>
            <Group.Item value="timeline">
              {persian ? 'خط زمانی' : 'Timeline'}
            </Group.Item>
          </Group.Root>

          <Group.Root
            multiple
            variant="outline"
            defaultValue={['assigned']}
            aria-label={persian ? 'فیلترها' : 'Filters'}
            size={args.size}
            disabled={args.disabled}
            orientation={args.orientation}
          >
            <Group.Item value="assigned">
              {persian ? 'واگذار شده به من' : 'Assigned to me'}
            </Group.Item>

            <Group.Item value="due">
              {persian ? 'دارای مهلت' : 'Has a due date'}
            </Group.Item>
          </Group.Root>
        </div>
      </DirectionProvider>
    )
  },
} satisfies Meta<Args>

export default meta

export const ToggleGroup: StoryObj<typeof meta> = {}
