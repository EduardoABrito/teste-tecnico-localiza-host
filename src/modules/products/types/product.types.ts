import type { z } from 'zod'

import type { productCreateSchema, productSchema, productUpdateSchema } from '../schemas/product.schema'

export type Product = z.infer<typeof productSchema>

export type ProductCreateInput = z.infer<typeof productCreateSchema>
export type ProductUpdateInput = z.infer<typeof productUpdateSchema>

export type ProductListItem = Pick<Product, 'id' | 'name' | 'price' | 'category' | 'imageUrl'>

export type ListProductsParams = {
  page?: number
  pageSize?: number
  search?: string
  category?: string
}

export type ListProductsResult = {
  items: ProductListItem[]
  total: number
  page: number
  pageSize: number
}

export type UseProductsParams = {
  filters: ListProductsParams
  enabled?: boolean
}

export type UseProductMutationsResult = {
  create: (input: ProductCreateInput) => Promise<Product>
  update: (params: { id: string; input: ProductUpdateInput }) => Promise<Product>
  remove: (id: string) => Promise<void>
  isPending: boolean
}
