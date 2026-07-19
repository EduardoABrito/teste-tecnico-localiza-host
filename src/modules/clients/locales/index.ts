import enUS from './en-US/clients.json'
import ptBR from './pt-BR/clients.json'

export const clientsLocales = { 'pt-BR': ptBR, 'en-US': enUS } as const
export type ClientsMessages = typeof ptBR
