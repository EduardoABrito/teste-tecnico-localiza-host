import { getRequestConfig } from 'next-intl/server'

import { homeLocales, type HomeMessages } from '@/modules/home'
import { productsLocales, type ProductsMessages } from '@/modules/products'
import { errorsLocales, type ErrorsMessages } from '@/shared/errors'
import { commonLocales, type CommonMessages } from '@/shared/i18n'

export const I18N = {
  DEFAULT_LOCALE: 'pt-BR',
  TIME_ZONE: 'America/Sao_Paulo',
  LOCALES: ['pt-BR'] as const,
} as const

export type SupportedLocale = (typeof I18N.LOCALES)[number]

/**
 * Registry de locales por módulo. Adicionar/remover módulo = uma linha aqui.
 * Cada módulo expõe `{nome}Locales` via seu próprio barrel.
 */
const LOCALE_REGISTRY = {
  common: commonLocales,
  errors: errorsLocales,
  home: homeLocales,
  products: productsLocales,
} as const

export type Messages = {
  common: CommonMessages
  errors: ErrorsMessages
  home: HomeMessages
  products: ProductsMessages
}

async function loadMessages(locale: SupportedLocale): Promise<Messages> {
  return Object.fromEntries(
    Object.entries(LOCALE_REGISTRY).map(([namespace, locales]) => [namespace, locales[locale]]),
  ) as Messages
}

export default getRequestConfig(async () => {
  const locale = I18N.DEFAULT_LOCALE
  const messages = await loadMessages(locale)
  return {
    locale,
    messages,
    timeZone: I18N.TIME_ZONE,
  }
})
