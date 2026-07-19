import { cookies } from 'next/headers'
import { getRequestConfig } from 'next-intl/server'

import { clientsLocales, type ClientsMessages } from '@/modules/clients'
import { errorsLocales, type ErrorsMessages } from '@/shared/errors'
import { commonLocales, type CommonMessages } from '@/shared/i18n'

import { I18N, isSupportedLocale, type SupportedLocale } from './i18n.constants'

export { I18N, isSupportedLocale, type SupportedLocale }

/**
 * Registry de locales por módulo. Adicionar/remover módulo = uma linha aqui.
 * Cada módulo expõe `{nome}Locales` via seu próprio barrel.
 */
const LOCALE_REGISTRY = {
  common: commonLocales,
  errors: errorsLocales,
  clients: clientsLocales,
} as const

export type Messages = {
  common: CommonMessages
  errors: ErrorsMessages
  clients: ClientsMessages
}

async function loadMessages(locale: SupportedLocale): Promise<Messages> {
  return Object.fromEntries(
    Object.entries(LOCALE_REGISTRY).map(([namespace, locales]) => [namespace, locales[locale]]),
  ) as Messages
}

export default getRequestConfig(async () => {
  const cookieLocale = (await cookies()).get(I18N.COOKIE_NAME)?.value
  const locale = isSupportedLocale(cookieLocale) ? cookieLocale : I18N.DEFAULT_LOCALE
  const messages = await loadMessages(locale)
  return {
    locale,
    messages,
    timeZone: I18N.TIME_ZONE,
  }
})
