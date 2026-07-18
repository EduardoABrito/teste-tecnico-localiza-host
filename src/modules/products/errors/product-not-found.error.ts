import { NotFoundError } from '@/shared/errors'

export class ProductNotFoundError extends NotFoundError {
  readonly code = 'PRODUCT_NOT_FOUND'
  constructor(productId: string, options?: { cause?: unknown }) {
    super(`Product ${productId} not found`, options)
  }
}
