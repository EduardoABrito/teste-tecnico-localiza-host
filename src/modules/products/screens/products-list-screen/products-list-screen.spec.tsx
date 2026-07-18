import { NextIntlClientProvider } from 'next-intl'

import { render, screen } from '@testing-library/react'

import productsMessages from '@/modules/products/locales/pt-BR/products.json'

import { ProductsListScreen } from './products-list-screen.screen'

jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: jest.fn() }),
}))

jest.mock('../../hooks/useProducts.hook', () => ({
  useProducts: () => ({ data: { items: [] }, isLoading: false, isError: false, refetch: jest.fn() }),
}))

jest.mock('../../hooks/useProductsFilters.hook', () => ({
  useProductsFilters: () => ({
    filters: { search: undefined, category: undefined, page: 1 },
    setFilter: jest.fn(),
    clear: jest.fn(),
  }),
}))

describe('ProductsListScreen', () => {
  it('mostra o título e o estado vazio via i18n', () => {
    render(
      <NextIntlClientProvider locale="pt-BR" messages={{ products: productsMessages }}>
        <ProductsListScreen />
      </NextIntlClientProvider>,
    )
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(productsMessages.list.title)
    expect(screen.getByText(productsMessages.list.empty)).toBeInTheDocument()
  })
})
