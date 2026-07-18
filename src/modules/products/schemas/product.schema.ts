import { z } from 'zod'

export const productSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1),
  description: z.string(),
  price: z.number().positive(),
  category: z.string(),
  imageUrl: z.preprocess((value) => (value === '' || value === null ? undefined : value), z.string().url().optional()),
  createdAt: z.string(),
})

export const productCreateSchema = z.object({
  name: z.string({ required_error: 'products.errors.nameRequired' }).min(3, { message: 'products.errors.nameMin' }),
  description: z.string(),
  price: z
    .number({ required_error: 'products.errors.priceRequired' })
    .positive({ message: 'products.errors.pricePositive' }),
  category: z.string({ required_error: 'products.errors.categoryRequired' }).min(1, {
    message: 'products.errors.categoryRequired',
  }),
  imageUrl: z.union([z.string().url({ message: 'products.errors.imageUrlInvalid' }), z.literal(''), z.undefined()]),
})

export const productUpdateSchema = productCreateSchema.partial()

export const productListSchema = z.array(productSchema)
