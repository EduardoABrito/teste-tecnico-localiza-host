import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { UserDropdownSkeleton } from './user-dropdown-skeleton.component'

const meta: Meta<typeof UserDropdownSkeleton> = {
  title: 'shared/layout/navbar/user-dropdown-skeleton',
  component: UserDropdownSkeleton,
}

export default meta

type Story = StoryObj<typeof UserDropdownSkeleton>

export const Default: Story = {}
