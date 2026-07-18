import { NextIntlClientProvider } from 'next-intl'

import { fireEvent,render, screen } from '@testing-library/react'

import productsMessages from '@/modules/products/locales/pt-BR/products.json'

import { ProductCard } from './product-card.component'

const product = {
  id: '1',
  name: 'Produto Teste',
  price: 99.9,
  category: 'electronics',
  imageUrl: undefined,
}

const renderWithI18n = (ui: React.ReactElement) =>
  render(
    <NextIntlClientProvider locale="pt-BR" messages={{ products: productsMessages }}>
      {ui}
    </NextIntlClientProvider>,
  )

describe('ProductCard', () => {
  it('renderiza nome e preço formatado', () => {
    renderWithI18n(<ProductCard product={product} />)
    expect(screen.getByText('Produto Teste')).toBeInTheDocument()
    expect(screen.getByText(/R\$\s?99,90/)).toBeInTheDocument()
  })

  it('chama onClick quando clicável', () => {
    const onClick = jest.fn()
    renderWithI18n(<ProductCard product={product} onClick={onClick} />)
    fireEvent.click(screen.getByRole('button'))
    expect(onClick).toHaveBeenCalledWith(product)
  })
})
