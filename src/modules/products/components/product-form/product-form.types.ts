import type { Product } from '../../types/product.types'

export type ProductFormMode = 'create' | 'edit'

export type ProductFormParams = {
  mode: ProductFormMode
  productId?: string
  initialProduct?: Product
}
