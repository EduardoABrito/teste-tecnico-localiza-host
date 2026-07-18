import type { ZodIssue } from 'zod'

import { ValidationError } from '@/shared/errors'

export class ProductValidationError extends ValidationError {
  readonly code = 'PRODUCT_VALIDATION_ERROR'
  constructor(issues: ZodIssue[], options?: { cause?: unknown }) {
    super('Product validation failed', issues, options)
  }
}
