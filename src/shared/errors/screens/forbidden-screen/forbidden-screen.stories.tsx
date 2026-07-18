import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { ForbiddenScreen } from './forbidden-screen.screen'

const meta: Meta<typeof ForbiddenScreen> = {
  title: 'shared/errors/screens/forbidden-screen',
  component: ForbiddenScreen,
}

export default meta

type Story = StoryObj<typeof ForbiddenScreen>

export const Default: Story = {}
