'use server'

import { cookies } from 'next/headers'

import { I18N, type SupportedLocale } from '@/config/i18n.constants'

export async function setLocale(locale: SupportedLocale) {
  const cookieStore = await cookies()
  cookieStore.set(I18N.COOKIE_NAME, locale, { path: '/', maxAge: 60 * 60 * 24 * 365 })
}
