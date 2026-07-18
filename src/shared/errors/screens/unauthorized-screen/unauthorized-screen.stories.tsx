import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { UnauthorizedScreen } from './unauthorized-screen.screen'

const meta: Meta<typeof UnauthorizedScreen> = {
  title: 'shared/errors/screens/unauthorized-screen',
  component: UnauthorizedScreen,
}

export default meta

type Story = StoryObj<typeof UnauthorizedScreen>

export const Default: Story = {}
