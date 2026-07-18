import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { SigninScreen } from './signin-screen.screen'

const meta: Meta<typeof SigninScreen> = {
  title: 'shared/auth/screens/signin-screen',
  component: SigninScreen,
}

export default meta

type Story = StoryObj<typeof SigninScreen>

export const Default: Story = {}
