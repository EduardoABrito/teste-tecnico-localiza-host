import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, fn, userEvent, within } from 'storybook/test'

import { ProductCard } from './product-card.component'

const meta: Meta<typeof ProductCard> = {
  title: 'modules/products/components/product-card',
  component: ProductCard,
}

export default meta

type Story = StoryObj<typeof ProductCard>

export const Default: Story = {
  args: {
    product: {
      id: '1',
      name: 'Notebook 14"',
      price: 3299,
      category: 'electronics',
    },
  },
}

export const Compact: Story = {
  args: {
    ...Default.args,
    variant: 'compact',
  },
}

export const ClickableInteraction: Story = {
  args: {
    ...Default.args,
    onClick: fn(),
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const card = await canvas.findByTestId('product-card')

    await expect(card).toHaveAttribute('role', 'button')

    await userEvent.click(card)

    await expect(args.onClick).toHaveBeenCalledTimes(1)
    await expect(args.onClick).toHaveBeenCalledWith(args.product)
  },
}
