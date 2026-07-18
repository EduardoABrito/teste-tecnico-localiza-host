import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { InternalError } from './internal-error.component'

const meta: Meta<typeof InternalError> = {
  title: 'shared/errors/components/internal-error',
  component: InternalError,
}

export default meta

type Story = StoryObj<typeof InternalError>

export const Default: Story = {}

export const WithRetry: Story = {
  args: {
    onRetry: () => {},
  },
}
