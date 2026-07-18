import { NextIntlClientProvider } from 'next-intl'

import { render, screen } from '@testing-library/react'

import productsMessages from '@/modules/products/locales/pt-BR/products.json'

import { ProductNotFoundError } from '../../errors'
import { ProductDetailScreen } from './product-detail-screen.screen'

const product = {
  id: '1',
  name: 'Notebook',
  description: 'Descrição do produto',
  price: 1234.5,
  category: 'electronics',
  createdAt: new Date('2024-01-01T00:00:00Z').toISOString(),
}

jest.mock('../../hooks/useProduct.hook', () => ({
  useProduct: () => mockHookValue,
}))

let mockHookValue: { data?: typeof product; isLoading: boolean; isError: boolean; error?: unknown } = {
  data: product,
  isLoading: false,
  isError: false,
}

/**
 * `React.use(promise)` exige que a Promise já esteja "tracked" como resolvida
 * (status fulfilled + value) para destravar suspense em jsdom de forma síncrona.
 * Construímos uma thenable compatível com o protocolo do React 19.
 */
const resolvedThenable = <T,>(value: T) => {
  const thenable = Promise.resolve(value) as Promise<T> & { status: 'fulfilled'; value: T }
  thenable.status = 'fulfilled'
  thenable.value = value
  return thenable
}

const renderWithI18n = () =>
  render(
    <NextIntlClientProvider locale="pt-BR" messages={{ products: productsMessages }}>
      <ProductDetailScreen params={resolvedThenable({ id: '1' })} />
    </NextIntlClientProvider>,
  )

describe('ProductDetailScreen', () => {
  it('renderiza dados do produto quando carregado', () => {
    mockHookValue = { data: product, isLoading: false, isError: false }
    renderWithI18n()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Notebook')
    expect(screen.getByText(/R\$\s?1\.234,50/)).toBeInTheDocument()
  })

  it('renderiza tela de NotFound quando erro é ProductNotFoundError', () => {
    mockHookValue = { isLoading: false, isError: true, error: new ProductNotFoundError('1') }
    renderWithI18n()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(productsMessages.errors.notFoundTitle)
  })
})
