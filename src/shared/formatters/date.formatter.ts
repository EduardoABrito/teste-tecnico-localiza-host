import { UTCDate } from '@date-fns/utc'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'

export const formatDate = (date: string | Date, formatType: string = 'dd/MM/yyyy') => {
  const utcDate = new UTCDate(date)
  return format(utcDate, formatType, { locale: ptBR })
}

export const formatDateTime = (date: string | Date, formatType: string = 'dd/MM/yyyy HH:mm') => {
  const utcDate = new UTCDate(date)
  return format(utcDate, formatType, { locale: ptBR })
}
