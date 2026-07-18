import { NextIntlClientProvider } from 'next-intl'

import { render, screen } from '@testing-library/react'

import homeMessages from '@/modules/home/locales/pt-BR/home.json'

import { HomeScreen } from './home-screen.screen'

describe('HomeScreen', () => {
  it('renderiza o título e o CTA via i18n', () => {
    render(
      <NextIntlClientProvider locale="pt-BR" messages={{ home: homeMessages }}>
        <HomeScreen />
      </NextIntlClientProvider>,
    )
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(homeMessages.title)
    // HeroUI `Button as={Link}` renderiza como `<a>` sem role="button"; consultamos pelo link.
    expect(screen.getByRole('link', { name: homeMessages.ctaProducts })).toHaveAttribute('href', '/products')
  })
})
