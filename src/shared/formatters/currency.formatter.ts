/**
 * Formata número como moeda BRL (`R$ 1.234,56`).
 * Quando `compact = true`, usa notação curta (`R$ 1,23 mi`).
 * `value` aceita qualquer valor numérico-conversível;
 * retorna `''` para inválidos para evitar `NaN` em UI.
 */
export const toCurrency = (value: unknown, compact = false) => {
  if (!value || Number.isNaN(Number(value))) return ''
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: compact ? 3 : 2,
    notation: compact ? 'compact' : 'standard',
  }).format(Number(value))
}
