import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { ProductCreateScreen } from './product-create-screen.screen'

const meta: Meta<typeof ProductCreateScreen> = {
  title: 'modules/products/screens/product-create-screen',
  component: ProductCreateScreen,
}

export default meta

type Story = StoryObj<typeof ProductCreateScreen>

export const Default: Story = {}
