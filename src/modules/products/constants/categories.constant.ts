/**
 * Lista fixa de categorias de produto. As chaves correspondem
 * a entradas em `src/locales/pt-BR/products.json` (`categories.*`)
 * para tradução. Use `CATEGORIES.LIST` para iterar e `CATEGORIES.KEYS`
 * para validação.
 */
export const CATEGORIES = {
  LIST: ['electronics', 'appliances', 'tools', 'office', 'home'] as const,
} as const

export type ProductCategory = (typeof CATEGORIES.LIST)[number]
