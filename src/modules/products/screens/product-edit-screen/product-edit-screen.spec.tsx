import { NextIntlClientProvider } from 'next-intl'

import { render, screen } from '@testing-library/react'

import productsMessages from '@/modules/products/locales/pt-BR/products.json'

import { ProductEditScreen } from './product-edit-screen.screen'

jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: jest.fn() }),
}))

jest.mock('../../hooks/useProduct.hook', () => ({
  useProduct: () => ({ data: undefined, isLoading: false }),
}))

jest.mock('../../hooks/useProductMutations.hook', () => ({
  useProductMutations: () => ({
    create: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
    isPending: false,
  }),
}))

/**
 * `React.use(promise)` exige que a Promise já esteja "tracked" como resolvida
 * (status fulfilled + value) para destravar suspense em jsdom de forma síncrona.
 */
const resolvedThenable = <T,>(value: T) => {
  const thenable = Promise.resolve(value) as Promise<T> & { status: 'fulfilled'; value: T }
  thenable.status = 'fulfilled'
  thenable.value = value
  return thenable
}

describe('ProductEditScreen', () => {
  it('renderiza ProductForm em modo edit com id resolvido das params', () => {
    render(
      <NextIntlClientProvider locale="pt-BR" messages={{ products: productsMessages }}>
        <ProductEditScreen params={resolvedThenable({ id: 'abc-123' })} />
      </NextIntlClientProvider>,
    )
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(productsMessages.form.editTitle)
  })
})
