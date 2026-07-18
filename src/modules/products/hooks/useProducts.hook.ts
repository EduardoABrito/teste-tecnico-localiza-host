'use client'

import { useQuery } from '@tanstack/react-query'

import { QUERY_KEYS } from '../constants'
import { listProducts } from '../services/products.service'
import type { UseProductsParams } from '../types/product.types'

export const useProducts = ({ filters, enabled = true }: UseProductsParams) => {
  return useQuery({
    queryKey: [QUERY_KEYS.PRODUCTS_LIST, filters],
    queryFn: () => listProducts(filters),
    enabled,
  })
}
