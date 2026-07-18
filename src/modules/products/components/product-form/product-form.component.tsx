'use client'

import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

import { zodResolver } from '@hookform/resolvers/zod'

import { useLocale } from '@/shared/i18n'

import { CATEGORIES } from '../../constants'
import { useProductMutations } from '../../hooks/useProductMutations.hook'
import { productCreateSchema } from '../../schemas/product.schema'
import type { ProductCreateInput } from '../../types/product.types'
import { styles } from './product-form.styles'
import type { ProductFormParams } from './product-form.types'

const DEFAULT_VALUES: ProductCreateInput = {
  name: '',
  description: '',
  price: 0,
  category: '',
  imageUrl: undefined,
}

/** Resolve uma mensagem do schema (`'products.errors.X'`) na árvore i18n. */
const resolvePath = (root: Record<string, unknown>, path: string | undefined): string | undefined => {
  if (!path) return undefined
  const segments = path.split('.')
  let cursor: unknown = root
  for (const segment of segments) {
    if (cursor && typeof cursor === 'object' && segment in (cursor as Record<string, unknown>)) {
      cursor = (cursor as Record<string, unknown>)[segment]
    } else {
      return undefined
    }
  }
  return typeof cursor === 'string' ? cursor : undefined
}

export const ProductForm = ({ mode, productId, initialProduct }: ProductFormParams) => {
  const messages = useLocale()
  const { form, filters, categories } = useLocale('products')
  const categoriesMap = categories as Record<string, string>
  const translateError = (key: string | undefined) =>
    resolvePath(messages as unknown as Record<string, unknown>, key) ?? key ?? ''
  const router = useRouter()
  const { create, update, isPending } = useProductMutations()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProductCreateInput>({
    resolver: zodResolver(productCreateSchema),
    defaultValues: DEFAULT_VALUES,
  })

  useEffect(() => {
    if (mode === 'edit' && initialProduct) {
      reset({
        name: initialProduct.name,
        description: initialProduct.description,
        price: initialProduct.price,
        category: initialProduct.category,
        imageUrl: initialProduct.imageUrl,
      })
    }
  }, [mode, initialProduct, reset])

  const onSubmit = handleSubmit(async (input) => {
    if (mode === 'create') {
      const created = await create(input)
      router.push(`/products/${created.id}`)
      return
    }
    if (productId) {
      const updated = await update({ id: productId, input })
      router.push(`/products/${updated.id}`)
    }
  })

  const title = mode === 'create' ? form.createTitle : form.editTitle

  return (
    <form data-testid="product-form" className={styles.container()} onSubmit={onSubmit} noValidate>
      <h1 className={styles.title()}>{title}</h1>

      <div className={styles.field()}>
        <label htmlFor="name" className={styles.fieldLabel()}>
          {form.nameLabel}
        </label>
        <input
          id="name"
          type="text"
          placeholder={form.namePlaceholder}
          className={styles.input()}
          {...register('name')}
        />
        {errors.name && <span className={styles.error()}>{translateError(errors.name.message)}</span>}
      </div>

      <div className={styles.field()}>
        <label htmlFor="description" className={styles.fieldLabel()}>
          {form.descriptionLabel}
        </label>
        <textarea
          id="description"
          placeholder={form.descriptionPlaceholder}
          className={styles.input()}
          rows={4}
          {...register('description')}
        />
      </div>

      <div className={styles.field()}>
        <label htmlFor="price" className={styles.fieldLabel()}>
          {form.priceLabel}
        </label>
        <input
          id="price"
          type="number"
          step="0.01"
          placeholder={form.pricePlaceholder}
          className={styles.input()}
          {...register('price', { valueAsNumber: true })}
        />
        {errors.price && <span className={styles.error()}>{translateError(errors.price.message)}</span>}
      </div>

      <div className={styles.field()}>
        <label htmlFor="category" className={styles.fieldLabel()}>
          {form.categoryLabel}
        </label>
        <select id="category" className={styles.input()} {...register('category')}>
          <option value="">{filters.categoryAll}</option>
          {CATEGORIES.LIST.map((slug) => (
            <option key={slug} value={slug}>
              {categoriesMap[slug] ?? slug}
            </option>
          ))}
        </select>
        {errors.category && <span className={styles.error()}>{translateError(errors.category.message)}</span>}
      </div>

      <div className={styles.field()}>
        <label htmlFor="imageUrl" className={styles.fieldLabel()}>
          {form.imageUrlLabel}
        </label>
        <input
          id="imageUrl"
          type="url"
          placeholder={form.imageUrlPlaceholder}
          className={styles.input()}
          {...register('imageUrl', { setValueAs: (value) => (value === '' ? undefined : value) })}
        />
        {errors.imageUrl && <span className={styles.error()}>{translateError(errors.imageUrl.message)}</span>}
      </div>

      <div className={styles.actions()}>
        <Link href="/products" className="inline-flex px-4 py-2 rounded border border-gray-300 hover:bg-gray-50">
          {form.cancel}
        </Link>
        <button type="submit" disabled={isPending} className="inline-flex px-4 py-2 rounded bg-primary text-white hover:opacity-90 disabled:opacity-50">
          {isPending ? form.saving : form.submit}
        </button>
      </div>
    </form>
  )
}
