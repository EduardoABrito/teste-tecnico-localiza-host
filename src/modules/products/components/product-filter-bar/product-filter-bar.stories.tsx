import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, fn, userEvent, within } from 'storybook/test'

import { ProductFilterBar } from './product-filter-bar.component'

const meta: Meta<typeof ProductFilterBar> = {
  title: 'modules/products/components/product-filter-bar',
  component: ProductFilterBar,
  args: {
    onChange: fn(),
    onClear: fn(),
  },
}

export default meta

type Story = StoryObj<typeof ProductFilterBar>

export const Default: Story = {
  args: {
    search: '',
    category: '',
  },
}

export const SearchAndFilter: Story = {
  args: {
    search: '',
    category: '',
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)

    const searchInput = canvas.getByLabelText(/Buscar/i)
    await userEvent.type(searchInput, 'notebook')
    // onChange é chamado a cada caractere; última chamada deve ser com a string completa
    await expect(args.onChange).toHaveBeenLastCalledWith({
      key: 'search',
      value: 'notebook',
    })

    const categorySelect = canvas.getByLabelText(/Categoria/i)
    await userEvent.selectOptions(categorySelect, 'electronics')
    await expect(args.onChange).toHaveBeenLastCalledWith({
      key: 'category',
      value: 'electronics',
    })

    const clearButton = canvas.getByRole('button', { name: /Limpar filtros/i })
    await userEvent.click(clearButton)
    await expect(args.onClear).toHaveBeenCalledTimes(1)
  },
}
