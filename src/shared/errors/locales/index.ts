import enUS from './en-US/errors.json'
import ptBR from './pt-BR/errors.json'

export const errorsLocales = { 'pt-BR': ptBR, 'en-US': enUS } as const
export type ErrorsMessages = typeof ptBR
