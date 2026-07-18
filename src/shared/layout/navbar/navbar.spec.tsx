import { NextIntlClientProvider } from 'next-intl'

import { render, screen } from '@testing-library/react'

import commonMessages from '@/shared/i18n/locales/pt-BR/common.json'

import { Navbar } from './navbar.component'

jest.mock(
  'lucide-react',
  () =>
    new Proxy(
      {},
      {
        get: (_t, name) =>
          function MockIcon() {
            return <span data-testid={`icon-${String(name)}`} />
          },
      },
    ),
)

jest.mock('@/shared/auth/utils', () => ({
  openKeycloakPasswordChange: jest.fn(),
}))

jest.mock('next-auth/react', () => ({
  useSession: () => ({ data: null, status: 'unauthenticated' }),
  signIn: jest.fn(),
  signOut: jest.fn(),
}))

const renderWithI18n = (ui: React.ReactElement) =>
  render(
    <NextIntlClientProvider locale="pt-BR" messages={{ common: commonMessages }} timeZone="America/Sao_Paulo">
      {ui}
    </NextIntlClientProvider>,
  )

describe('Navbar', () => {
  it('renderiza a logo com alt do i18n', () => {
    renderWithI18n(<Navbar />)
    expect(screen.getByRole('img', { name: 'Localiza Logo' })).toBeInTheDocument()
  })

  it('renderiza o UserDropdown (botão de signin para sessão anônima)', () => {
    renderWithI18n(<Navbar />)
    expect(screen.getByTestId('signin-button')).toBeInTheDocument()
  })
})
