'use client'

import { use } from 'react'

import { useLocale } from '@/shared/i18n'

import { ProductForm } from '../../components/product-form'
import { useProduct } from '../../hooks/useProduct.hook'
import { styles } from './product-edit-screen.styles'
import type { ProductEditScreenParams } from './product-edit-screen.types'

export const ProductEditScreen = ({ params }: ProductEditScreenParams) => {
  const { id } = use(params)
  const { detail } = useLocale('products')
  const { data, isLoading } = useProduct({ id, enabled: Boolean(id) })

  if (isLoading) {
    return <p className={styles.loading()}>{detail.loading}</p>
  }

  return <ProductForm mode="edit" productId={id} initialProduct={data} />
}
