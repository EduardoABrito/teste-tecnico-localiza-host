import { NextIntlClientProvider } from 'next-intl'

import { render, screen } from '@testing-library/react'

import { AuthErrorScreen } from './auth-error-screen.screen'

const messages = {
  errors: { generic: 'Ocorreu um erro.' },
  common: { buttons: { backToHome: 'Voltar' } },
}

describe('AuthErrorScreen', () => {
  it('renderiza título e descrição genéricos', () => {
    render(
      <NextIntlClientProvider locale="pt-BR" messages={messages}>
        <AuthErrorScreen />
      </NextIntlClientProvider>,
    )
    expect(screen.getAllByText('Ocorreu um erro.').length).toBeGreaterThan(0)
  })
})
