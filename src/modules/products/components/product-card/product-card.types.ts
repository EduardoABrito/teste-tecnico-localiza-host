import type { ProductListItem } from '../../types/product.types'

export type ProductCardParams = {
  product: ProductListItem
  onClick?: (product: ProductListItem) => void
  variant?: 'default' | 'compact'
}
