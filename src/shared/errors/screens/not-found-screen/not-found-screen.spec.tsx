import { NextIntlClientProvider } from 'next-intl'

import { render, screen } from '@testing-library/react'

import { NotFoundScreen } from './not-found-screen.screen'

const messages = {
  errors: { notFound: 'Conteúdo não encontrado.' },
  common: { buttons: { backToHome: 'Voltar para a página inicial' } },
}

describe('NotFoundScreen', () => {
  it('renderiza título 404 e mensagem traduzida', () => {
    render(
      <NextIntlClientProvider locale="pt-BR" messages={messages}>
        <NotFoundScreen />
      </NextIntlClientProvider>,
    )
    expect(screen.getByRole('heading', { name: '404' })).toBeInTheDocument()
    expect(screen.getByText('Conteúdo não encontrado.')).toBeInTheDocument()
  })
})
