import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { HomeScreen } from './home-screen.screen'

const meta: Meta<typeof HomeScreen> = {
  title: 'modules/home/screens/home-screen',
  component: HomeScreen,
}

export default meta

type Story = StoryObj<typeof HomeScreen>

export const Default: Story = {}
