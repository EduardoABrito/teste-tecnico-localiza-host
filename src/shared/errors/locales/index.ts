import ptBR from './pt-BR/errors.json'

export const errorsLocales = { 'pt-BR': ptBR } as const
export type ErrorsMessages = typeof ptBR
