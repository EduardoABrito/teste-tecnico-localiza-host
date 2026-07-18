import { NextIntlClientProvider } from 'next-intl'

import { render, screen } from '@testing-library/react'

import { UnauthorizedScreen } from './unauthorized-screen.screen'

const messages = {
  errors: { unauthorized: 'Você não possui permissão.' },
  common: { buttons: { backToHome: 'Voltar' } },
}

describe('UnauthorizedScreen', () => {
  it('renderiza 401 e descrição', () => {
    render(
      <NextIntlClientProvider locale="pt-BR" messages={messages}>
        <UnauthorizedScreen />
      </NextIntlClientProvider>,
    )
    expect(screen.getByRole('heading', { name: '401' })).toBeInTheDocument()
    expect(screen.getByText('Você não possui permissão.')).toBeInTheDocument()
  })
})
