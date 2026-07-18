import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { NotFoundScreen } from './not-found-screen.screen'

const meta: Meta<typeof NotFoundScreen> = {
  title: 'shared/errors/screens/not-found-screen',
  component: NotFoundScreen,
}

export default meta

type Story = StoryObj<typeof NotFoundScreen>

export const Default: Story = {}
