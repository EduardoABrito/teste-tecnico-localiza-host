import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { ProductForm } from './product-form.component'

const meta: Meta<typeof ProductForm> = {
  title: 'modules/products/components/product-form',
  component: ProductForm,
}

export default meta

type Story = StoryObj<typeof ProductForm>

export const Create: Story = { args: { mode: 'create' } }
export const Edit: Story = { args: { mode: 'edit', productId: '00000000-0000-0000-0000-000000000001' } }
