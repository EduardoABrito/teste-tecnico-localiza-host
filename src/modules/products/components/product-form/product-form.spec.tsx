import { NextIntlClientProvider } from 'next-intl'

import { render, screen } from '@testing-library/react'

import productsMessages from '@/modules/products/locales/pt-BR/products.json'

import { ProductForm } from './product-form.component'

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

const renderWithI18n = (ui: React.ReactElement) =>
  render(
    <NextIntlClientProvider locale="pt-BR" messages={{ products: productsMessages }}>
      {ui}
    </NextIntlClientProvider>,
  )

describe('ProductForm', () => {
  it('renderiza título de criação no modo create', () => {
    renderWithI18n(<ProductForm mode="create" />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(productsMessages.form.createTitle)
  })

  it('renderiza título de edição no modo edit', () => {
    renderWithI18n(<ProductForm mode="edit" productId="1" />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(productsMessages.form.editTitle)
  })
})
