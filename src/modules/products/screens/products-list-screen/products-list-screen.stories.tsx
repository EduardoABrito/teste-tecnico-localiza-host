import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { ProductsListScreen } from './products-list-screen.screen'

const meta: Meta<typeof ProductsListScreen> = {
  title: 'modules/products/screens/products-list-screen',
  component: ProductsListScreen,
}

export default meta

type Story = StoryObj<typeof ProductsListScreen>

export const Default: Story = {}
