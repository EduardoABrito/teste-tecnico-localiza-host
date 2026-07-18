import { NextIntlClientProvider } from 'next-intl'

import { render, screen } from '@testing-library/react'

import commonMessages from '@/shared/i18n/locales/pt-BR/common.json'

import { AppShell } from './app-shell.component'

jest.mock('@/shared/layout/env-bar', () => ({
  EnvBar: ({ env }: { env: string }) => <div data-testid="env-bar">{env}</div>,
}))

jest.mock('@/shared/layout/footer', () => ({
  Footer: () => <div data-testid="footer" />,
}))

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

const renderWithProviders = (ui: React.ReactElement) =>
  render(
    <NextIntlClientProvider locale="pt-BR" messages={{ common: commonMessages }} timeZone="America/Sao_Paulo">
      {ui}
    </NextIntlClientProvider>,
  )

describe('AppShell', () => {
  it('renderiza os filhos dentro do shell', () => {
    renderWithProviders(
      <AppShell>
        <main data-testid="content">Conteúdo</main>
      </AppShell>,
    )
    expect(screen.getByTestId('content')).toHaveTextContent('Conteúdo')
  })

  it('renderiza a Navbar (logo) compondo o cabeçalho', () => {
    renderWithProviders(
      <AppShell>
        <span>x</span>
      </AppShell>,
    )
    expect(screen.getByRole('img', { name: 'Localiza Logo' })).toBeInTheDocument()
  })
})
