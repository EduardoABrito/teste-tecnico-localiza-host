'use client'

import { use } from 'react'
import Link from 'next/link'

import { formatDateTime,toCurrency } from '@/shared/formatters'
import { useLocale } from '@/shared/i18n'

import { ProductNotFoundError } from '../../errors'
import { useProduct } from '../../hooks/useProduct.hook'
import { styles } from './product-detail-screen.styles'
import type { ProductDetailScreenParams } from './product-detail-screen.types'

export const ProductDetailScreen = ({ params }: ProductDetailScreenParams) => {
  const { id: productId } = use(params)
  const { detail, errors, categories } = useLocale('products')
  const { data, isLoading, isError, error } = useProduct({ id: productId })

  const translateCategory = (slug: string) => (categories as Record<string, string>)[slug] ?? slug

  if (isLoading) {
    return <p className={styles.loading()}>{detail.loading}</p>
  }

  if (error instanceof ProductNotFoundError || (isError && error?.message?.toLowerCase().includes('not found'))) {
    return (
      <div className={styles.container()}>
        <h1 className={styles.title()}>{errors.notFoundTitle}</h1>
        <p className={styles.notFoundDescription()}>{errors.notFoundDescription}</p>
        <Link href="/products" className="inline-flex px-4 py-2 rounded bg-ghost hover:opacity-80">
          {detail.backToList}
        </Link>
      </div>
    )
  }

  if (isError) {
    return (
      <div className={styles.container()}>
        <h1 className={styles.errorTitle()}>{errors.loadFailed}</h1>
        <Link href="/products" className="inline-flex px-4 py-2 rounded bg-ghost hover:opacity-80">
          {detail.backToList}
        </Link>
      </div>
    )
  }

  if (!data) return null

  return (
    <div className={styles.container()}>
      <header className={styles.header()}>
        <h1 className={styles.title()}>{data.name}</h1>
        <Link href={`/products/${data.id}/edit`} className="inline-flex px-4 py-2 rounded bg-primary text-white hover:opacity-90">
          {detail.edit}
        </Link>
      </header>

      <section className={styles.card()}>
        <div className={styles.row()}>
          <span className={styles.metaLabel()}>{detail.categoryLabel}</span>
          <span className={styles.metaValue()}>{translateCategory(data.category)}</span>
        </div>
        <div className={styles.row()}>
          <span className={styles.metaLabel()}>{detail.priceLabel}</span>
          <span className={styles.priceValue()}>{toCurrency(data.price)}</span>
        </div>
        <div className={styles.row()}>
          <span className={styles.metaLabel()}>{detail.descriptionLabel}</span>
          <p className={styles.description()}>{data.description}</p>
        </div>
        <div className={styles.row()}>
          <span className={styles.metaLabel()}>{detail.createdAtLabel}</span>
          <span>{formatDateTime(data.createdAt)}</span>
        </div>
      </section>

      <Link href="/products" className="inline-flex px-4 py-2 rounded border border-gray-300 hover:bg-gray-50">
        {detail.backToList}
      </Link>
    </div>
  )
}
