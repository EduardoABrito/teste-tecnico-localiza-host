import { NextIntlClientProvider } from 'next-intl'

import { render, screen } from '@testing-library/react'

import { ForbiddenScreen } from './forbidden-screen.screen'

jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: jest.fn() }),
}))

const messages = {
  errors: { unauthorized: 'Você não possui permissão.' },
  common: { buttons: { backToHome: 'Voltar' } },
}

describe('ForbiddenScreen', () => {
  it('renderiza 403 e descrição', () => {
    render(
      <NextIntlClientProvider locale="pt-BR" messages={messages}>
        <ForbiddenScreen />
      </NextIntlClientProvider>,
    )
    expect(screen.getByRole('heading', { name: '403' })).toBeInTheDocument()
    expect(screen.getByText('Você não possui permissão.')).toBeInTheDocument()
  })
})
