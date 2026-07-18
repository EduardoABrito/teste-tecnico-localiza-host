import { HttpError } from '@/shared/errors'
import { clientHttp, toQueryParams, unwrap } from '@/shared/http'

import { URLS } from '../constants'
import { ProductNotFoundError } from '../errors'
import { productListSchema, productSchema } from '../schemas/product.schema'
import type {
  ListProductsParams,
  ListProductsResult,
  Product,
  ProductCreateInput,
  ProductUpdateInput,
} from '../types/product.types'

const DEFAULT_PAGE_SIZE = 20

export async function listProducts(params: ListProductsParams = {}): Promise<ListProductsResult> {
  const queryParams = toQueryParams({
    page: params.page ?? 1,
    pageSize: params.pageSize ?? DEFAULT_PAGE_SIZE,
    search: params.search,
    category: params.category,
  })
  const response = await clientHttp.get<unknown>(URLS.LIST, { params: queryParams })
  const raw = unwrap(response)
  const items = productListSchema.parse(raw)
  return {
    items,
    total: items.length,
    page: params.page ?? 1,
    pageSize: params.pageSize ?? DEFAULT_PAGE_SIZE,
  }
}

export async function getProductById(id: string): Promise<Product> {
  try {
    const response = await clientHttp.get<unknown>(URLS.DETAIL(id))
    const raw = unwrap(response)
    return productSchema.parse(raw)
  } catch (err) {
    if (err instanceof HttpError && err.status === 404) {
      throw new ProductNotFoundError(id, { cause: err })
    }
    throw err
  }
}

export async function createProduct(input: ProductCreateInput): Promise<Product> {
  const response = await clientHttp.post<unknown>(URLS.CREATE, input)
  const raw = unwrap(response)
  return productSchema.parse(raw)
}

export type UpdateProductParams = {
  id: string
  input: ProductUpdateInput
}

export async function updateProduct({ id, input }: UpdateProductParams): Promise<Product> {
  try {
    const response = await clientHttp.put<unknown>(URLS.UPDATE(id), input)
    const raw = unwrap(response)
    return productSchema.parse(raw)
  } catch (err) {
    if (err instanceof HttpError && err.status === 404) {
      throw new ProductNotFoundError(id, { cause: err })
    }
    throw err
  }
}

export async function deleteProduct(id: string): Promise<void> {
  try {
    const response = await clientHttp.delete<unknown>(URLS.DELETE(id))
    unwrap(response)
  } catch (err) {
    if (err instanceof HttpError && err.status === 404) {
      throw new ProductNotFoundError(id, { cause: err })
    }
    throw err
  }
}
