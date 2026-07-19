/**
 * Constantes de locale — módulo leve, sem importar mensagens/módulos de feature.
 * Client Components e Server Actions devem importar DAQUI (não de `./i18n`),
 * para não puxar o barrel pesado de `@/modules/clients` (screens, hooks, etc.)
 * em bundles que só precisam saber quais locales existem.
 */
export const I18N = {
  DEFAULT_LOCALE: 'pt-BR',
  TIME_ZONE: 'America/Sao_Paulo',
  LOCALES: ['pt-BR', 'en-US'] as const,
  COOKIE_NAME: 'NEXT_LOCALE',
} as const

export type SupportedLocale = (typeof I18N.LOCALES)[number]

export const isSupportedLocale = (value: string | undefined): value is SupportedLocale =>
  (I18N.LOCALES as readonly string[]).includes(value ?? '')
