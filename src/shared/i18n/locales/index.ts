import enUS from './en-US/common.json'
import ptBR from './pt-BR/common.json'

export const commonLocales = { 'pt-BR': ptBR, 'en-US': enUS } as const
export type CommonMessages = typeof ptBR
