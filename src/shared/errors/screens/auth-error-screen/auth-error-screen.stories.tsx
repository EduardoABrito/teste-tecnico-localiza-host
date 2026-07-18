import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { AuthErrorScreen } from './auth-error-screen.screen'

const meta: Meta<typeof AuthErrorScreen> = {
  title: 'shared/errors/screens/auth-error-screen',
  component: AuthErrorScreen,
}

export default meta

type Story = StoryObj<typeof AuthErrorScreen>

export const Default: Story = {}
