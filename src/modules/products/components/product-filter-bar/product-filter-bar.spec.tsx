import { NextIntlClientProvider } from 'next-intl'

import { fireEvent,render, screen } from '@testing-library/react'

import productsMessages from '@/modules/products/locales/pt-BR/products.json'

import { ProductFilterBar } from './product-filter-bar.component'

const renderWithI18n = (ui: React.ReactElement) =>
  render(
    <NextIntlClientProvider locale="pt-BR" messages={{ products: productsMessages }}>
      {ui}
    </NextIntlClientProvider>,
  )

describe('ProductFilterBar', () => {
  it('dispara onChange ao digitar no campo de busca', () => {
    const onChange = jest.fn()
    renderWithI18n(<ProductFilterBar onChange={onChange} onClear={jest.fn()} />)
    fireEvent.change(screen.getByLabelText(productsMessages.filters.searchLabel), { target: { value: 'tv' } })
    expect(onChange).toHaveBeenCalledWith({ key: 'search', value: 'tv' })
  })

  it('chama onClear ao clicar em limpar filtros', () => {
    const onClear = jest.fn()
    renderWithI18n(<ProductFilterBar onChange={jest.fn()} onClear={onClear} />)
    fireEvent.click(screen.getByRole('button', { name: productsMessages.filters.clearAll }))
    expect(onClear).toHaveBeenCalled()
  })
})
