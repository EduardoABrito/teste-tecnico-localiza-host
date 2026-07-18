import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { ProductDetailScreen } from './product-detail-screen.screen'

const meta: Meta<typeof ProductDetailScreen> = {
  title: 'modules/products/screens/product-detail-screen',
  component: ProductDetailScreen,
}

export default meta

type Story = StoryObj<typeof ProductDetailScreen>

export const Default: Story = {
  args: {
    params: Promise.resolve({ id: '00000000-0000-0000-0000-000000000001' }),
  },
}
