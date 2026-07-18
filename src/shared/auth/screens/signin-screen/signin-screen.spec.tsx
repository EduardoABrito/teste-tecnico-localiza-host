import { NextIntlClientProvider } from 'next-intl'

import { render, screen } from '@testing-library/react'

import { commonLocales } from '@/shared/i18n/locales'

import { SigninScreen } from './signin-screen.screen'

const signInMock = jest.fn()

jest.mock('next-auth/react', () => ({
  signIn: (...args: unknown[]) => signInMock(...args),
}))

jest.mock('next/navigation', () => ({
  useSearchParams: () => new URLSearchParams('callbackUrl=/dashboard'),
}))

const messages = { common: commonLocales['pt-BR'] }

const renderWithProviders = (ui: React.ReactElement) =>
  render(
    <NextIntlClientProvider locale="pt-BR" messages={messages} timeZone="America/Sao_Paulo">
      {ui}
    </NextIntlClientProvider>,
  )

describe('SigninScreen', () => {
  beforeEach(() => {
    signInMock.mockReset()
  })

  it('chama signIn(keycloak) com callbackUrl extraído da query', () => {
    renderWithProviders(<SigninScreen />)
    expect(signInMock).toHaveBeenCalledWith('keycloak', { callbackUrl: '/dashboard' })
  })

  it('mostra mensagem de redirecionamento durante o redirect', () => {
    renderWithProviders(<SigninScreen />)
    expect(screen.getByText(/Redirecionando/i)).toBeInTheDocument()
  })
})
