import { NextIntlClientProvider } from 'next-intl'

import { render, screen } from '@testing-library/react'

import commonMessages from '@/shared/i18n/locales/pt-BR/common.json'

import { UserDropdown } from './user-dropdown.component'

jest.mock('lucide-react', () =>
  new Proxy({}, { get: (_t, name) => function MockIcon() { return <span data-testid={`icon-${String(name)}`} /> } })
)

jest.mock('@/shared/auth/utils', () => ({
  openKeycloakPasswordChange: jest.fn(),
}))

const useSessionMock = jest.fn()

jest.mock('next-auth/react', () => ({
  useSession: () => useSessionMock(),
  signIn: jest.fn(),
  signOut: jest.fn(),
}))

const renderWithI18n = (ui: React.ReactElement) =>
  render(
    <NextIntlClientProvider locale="pt-BR" messages={{ common: commonMessages }} timeZone="America/Sao_Paulo">
      {ui}
    </NextIntlClientProvider>,
  )

describe('UserDropdown', () => {
  beforeEach(() => {
    useSessionMock.mockReset()
  })

  it('exibe o skeleton enquanto a sessão está carregando', () => {
    useSessionMock.mockReturnValue({ data: null, status: 'loading' })
    renderWithI18n(<UserDropdown />)
    expect(screen.getByTestId('user-dropdown-skeleton')).toBeInTheDocument()
  })

  it('exibe botão de signin quando não autenticado', () => {
    useSessionMock.mockReturnValue({ data: null, status: 'unauthenticated' })
    renderWithI18n(<UserDropdown />)
    expect(screen.getByTestId('signin-button')).toHaveTextContent(commonMessages.navbar.signIn)
  })

  it('exibe greeting com o nome do usuário autenticado', () => {
    useSessionMock.mockReturnValue({
      data: { user: { name: 'Anderson', email: 'anderson@example.com', image: null } },
      status: 'authenticated',
    })
    renderWithI18n(<UserDropdown />)
    expect(screen.getByText('Olá, Anderson')).toBeInTheDocument()
  })
})
