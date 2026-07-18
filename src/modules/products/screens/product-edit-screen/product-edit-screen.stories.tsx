import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { ProductEditScreen } from './product-edit-screen.screen'

const meta: Meta<typeof ProductEditScreen> = {
  title: 'modules/products/screens/product-edit-screen',
  component: ProductEditScreen,
}

export default meta

type Story = StoryObj<typeof ProductEditScreen>

export const Default: Story = {
  args: {
    params: Promise.resolve({ id: '00000000-0000-0000-0000-000000000001' }),
  },
}
