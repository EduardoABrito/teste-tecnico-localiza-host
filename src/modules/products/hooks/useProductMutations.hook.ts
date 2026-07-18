'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'

import { useGlobalLoading } from '@/shared/loading'

import { QUERY_KEYS } from '../constants'
import { createProduct, deleteProduct, updateProduct, type UpdateProductParams } from '../services/products.service'
import type { Product, ProductCreateInput } from '../types/product.types'

/**
 * Hook agregador das mutações de products.
 *
 * Cada chamada (`create`, `update`, `remove`) liga `show()` no `onMutate`
 * e `hide()` no `onSettled` — pattern documentado em D12. Caller decide
 * ligar/desligar overlay porque listas paginadas refazem fetch silencioso.
 */
export const useProductMutations = () => {
  const queryClient = useQueryClient()
  const { show, hide } = useGlobalLoading()

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.PRODUCTS_LIST] })
  }

  const createMutation = useMutation<Product, Error, ProductCreateInput>({
    mutationFn: createProduct,
    onMutate: () => {
      show()
    },
    onSettled: () => {
      hide()
      invalidate()
    },
  })

  const updateMutation = useMutation<Product, Error, UpdateProductParams>({
    mutationFn: updateProduct,
    onMutate: () => {
      show()
    },
    onSettled: (_data, _error, variables) => {
      hide()
      invalidate()
      if (variables?.id) {
        queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.PRODUCT_DETAIL, variables.id] })
      }
    },
  })

  const deleteMutation = useMutation<void, Error, string>({
    mutationFn: deleteProduct,
    onMutate: () => {
      show()
    },
    onSettled: () => {
      hide()
      invalidate()
    },
  })

  return {
    create: createMutation.mutateAsync,
    update: updateMutation.mutateAsync,
    remove: deleteMutation.mutateAsync,
    isPending: createMutation.isPending || updateMutation.isPending || deleteMutation.isPending,
  }
}
