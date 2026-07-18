import { NextIntlClientProvider } from 'next-intl'

import { render, screen } from '@testing-library/react'

import productsMessages from '@/modules/products/locales/pt-BR/products.json'

import { ProductCreateScreen } from './product-create-screen.screen'

jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: jest.fn() }),
}))

jest.mock('../../hooks/useProductMutations.hook', () => ({
  useProductMutations: () => ({
    create: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
    isPending: false,
  }),
}))

describe('ProductCreateScreen', () => {
  it('renderiza ProductForm em modo create', () => {
    render(
      <NextIntlClientProvider locale="pt-BR" messages={{ products: productsMessages }}>
        <ProductCreateScreen />
      </NextIntlClientProvider>,
    )
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(productsMessages.form.createTitle)
  })
})
