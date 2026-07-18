'use client'

import { toCurrency } from '@/shared/formatters'
import { useLocale } from '@/shared/i18n'

import { styles } from './product-card.styles'
import type { ProductCardParams } from './product-card.types'

export const ProductCard = ({ product, onClick, variant = 'default' }: ProductCardParams) => {
  const { card } = useLocale('products')
  const isClickable = Boolean(onClick)
  const handleClick = () => onClick?.(product)
  const handleKey = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (!onClick) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onClick(product)
    }
  }

  return (
    <div
      data-testid="product-card"
      className={styles.card({ variant, clickable: isClickable })}
      onClick={isClickable ? handleClick : undefined}
      onKeyDown={isClickable ? handleKey : undefined}
      role={isClickable ? 'button' : undefined}
      tabIndex={isClickable ? 0 : undefined}
    >
      {product.imageUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={product.imageUrl} alt={product.name} className={styles.image()} width={48} height={48} />
      )}
      <div className={styles.body()}>
        <span className={styles.productName()}>{product.name}</span>
        <span className={styles.productPrice()}>{toCurrency(product.price)}</span>
      </div>
      {isClickable && <span className={styles.hint()}>{card.viewDetails}</span>}
    </div>
  )
}
