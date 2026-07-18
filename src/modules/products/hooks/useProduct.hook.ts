'use client'

import { useQuery } from '@tanstack/react-query'

import { QUERY_KEYS } from '../constants'
import { getProductById } from '../services/products.service'

export type UseProductParams = {
  id: string
  enabled?: boolean
}

export const useProduct = ({ id, enabled = true }: UseProductParams) => {
  return useQuery({
    queryKey: [QUERY_KEYS.PRODUCT_DETAIL, id],
    queryFn: () => getProductById(id),
    enabled: enabled && Boolean(id),
    retry: false,
  })
}
