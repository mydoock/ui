import { DirectionProvider } from '@base-ui/react/direction-provider'
import {
  Copy01Icon,
  Delete02Icon,
  Link01Icon,
  MoreHorizontalIcon,
  PencilEdit02Icon,
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { Button } from '../button/Button'
import { DropdownMenu as Menu } from './DropdownMenu'

const meta = {
  id: 'primitives-dropdown-menu',
  title: 'Primitives',
  render: function Render(_, context) {
    const persian = context.globals.language === 'fa'

    return (
      <DirectionProvider direction={persian ? 'rtl' : 'ltr'}>
        <Menu.Root>
          <Menu.Trigger
            aria-label={persian ? 'عملیات پروژه' : 'Project actions'}
            render={<Button size="icon" variant="outline" />}
          >
            <HugeiconsIcon
              icon={MoreHorizontalIcon}
              strokeWidth={1.75}
              aria-hidden
            />
          </Menu.Trigger>
          <Menu.Content className="w-56">
            <Menu.Item>
              <HugeiconsIcon
                icon={PencilEdit02Icon}
                strokeWidth={1.75}
                aria-hidden
              />
              {persian ? 'تغییر نام' : 'Rename'}
              <Menu.Shortcut>R</Menu.Shortcut>
            </Menu.Item>
            <Menu.Item>
              <HugeiconsIcon icon={Copy01Icon} strokeWidth={1.75} aria-hidden />
              {persian ? 'ساخت نسخهٔ دوم' : 'Duplicate'}
            </Menu.Item>
            <Menu.Item>
              <HugeiconsIcon icon={Link01Icon} strokeWidth={1.75} aria-hidden />
              {persian ? 'کپی پیوند' : 'Copy link'}
            </Menu.Item>
            <Menu.Sub>
              <Menu.SubTrigger>
                {persian ? 'انتقال به' : 'Move to'}
              </Menu.SubTrigger>
              <Menu.SubContent>
                <Menu.Item>{persian ? 'طراحی' : 'Design'}</Menu.Item>
                <Menu.Item>{persian ? 'مهندسی' : 'Engineering'}</Menu.Item>
                <Menu.Item>{persian ? 'بازاریابی' : 'Marketing'}</Menu.Item>
              </Menu.SubContent>
            </Menu.Sub>
            <Menu.Separator />
            <Menu.CheckboxItem defaultChecked>
              {persian ? 'نمایش کارهای انجام‌شده' : 'Show completed tasks'}
            </Menu.CheckboxItem>
            <Menu.Separator />
            <Menu.Group>
              <Menu.GroupLabel>
                {persian ? 'مرتب‌سازی بر اساس' : 'Sort by'}
              </Menu.GroupLabel>
              <Menu.RadioGroup defaultValue="updated">
                <Menu.RadioItem value="updated">
                  {persian ? 'آخرین به‌روزرسانی' : 'Last updated'}
                </Menu.RadioItem>
                <Menu.RadioItem value="name">
                  {persian ? 'نام' : 'Name'}
                </Menu.RadioItem>
              </Menu.RadioGroup>
            </Menu.Group>
            <Menu.Separator />
            <Menu.Item variant="destructive">
              <HugeiconsIcon
                icon={Delete02Icon}
                strokeWidth={1.75}
                aria-hidden
              />
              {persian ? 'حذف پروژه' : 'Delete project'}
            </Menu.Item>
          </Menu.Content>
        </Menu.Root>
      </DirectionProvider>
    )
  },
} satisfies Meta

export default meta

export const DropdownMenu: StoryObj<typeof meta> = {}
