'use client'

import { parseAsInteger, parseAsString, useQueryStates } from 'nuqs'

import type { ProductFilterKey } from '../types/use-products-filters.types'

/**
 * Estado de filtros da listagem de produtos persistido na querystring
 * via `nuqs`. Mantém `search`, `category` e `page` sincronizados com URL,
 * permitindo deep linking e back/forward.
 */
export const useProductsFilters = () => {
  const [filters, setFilters] = useQueryStates(
    {
      search: parseAsString.withDefault('').withOptions({ clearOnDefault: true }),
      category: parseAsString.withDefault('').withOptions({ clearOnDefault: true }),
      page: parseAsInteger.withDefault(1).withOptions({ clearOnDefault: true }),
    },
    { shallow: false },
  )

  const setFilter = (key: ProductFilterKey | 'page', value: string | number) => {
    if (key === 'page') {
      setFilters({ page: typeof value === 'number' ? value : Number(value) })
      return
    }
    setFilters({ [key]: String(value), page: 1 })
  }

  const clear = () => {
    setFilters({ search: '', category: '', page: 1 })
  }

  return {
    filters: {
      search: filters.search || undefined,
      category: filters.category || undefined,
      page: filters.page,
    },
    rawFilters: filters,
    setFilter,
    setFilters,
    clear,
  }
}
