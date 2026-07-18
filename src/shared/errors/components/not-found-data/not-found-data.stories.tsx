import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { NotFoundData } from './not-found-data.component'

const meta: Meta<typeof NotFoundData> = {
  title: 'shared/errors/components/not-found-data',
  component: NotFoundData,
}

export default meta

type Story = StoryObj<typeof NotFoundData>

export const Default: Story = {}
