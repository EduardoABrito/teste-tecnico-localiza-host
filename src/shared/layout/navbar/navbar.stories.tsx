import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { Navbar } from './navbar.component'

const meta: Meta<typeof Navbar> = {
  title: 'shared/layout/navbar',
  component: Navbar,
}

export default meta

type Story = StoryObj<typeof Navbar>

export const Default: Story = {}
