'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'

import { useLocale } from '@/shared/i18n'

import { ProductCard } from '../../components/product-card'
import { ProductFilterBar } from '../../components/product-filter-bar'
import { useProducts } from '../../hooks/useProducts.hook'
import { useProductsFilters } from '../../hooks/useProductsFilters.hook'
import { styles } from './products-list-screen.styles'

export const ProductsListScreen = () => {
  const { list } = useLocale('products')
  const router = useRouter()
  const { filters, setFilter, clear } = useProductsFilters()
  const { data, isLoading, isError, refetch } = useProducts({ filters })

  const items = data?.items ?? []

  return (
    <div className={styles.container()}>
      <header className={styles.header()}>
        <div>
          <h1 className={styles.title()}>{list.title}</h1>
          <p className={styles.subtitle()}>{list.subtitle}</p>
        </div>
        <Link href="/products/new" className="inline-flex px-4 py-2 rounded bg-primary text-white hover:opacity-90">
          {list.newProduct}
        </Link>
      </header>

      <ProductFilterBar
        search={filters.search}
        category={filters.category}
        onChange={({ key, value }) => setFilter(key, value)}
        onClear={clear}
      />

      {isLoading && <p className={styles.loading()}>{list.loading}</p>}

      {isError && (
        <div className={styles.errorWrapper()}>
          <p className={styles.errorTitle()}>{list.errorTitle}</p>
          <button 
            type="button" 
            onClick={() => refetch()}
            className="inline-flex px-4 py-2 rounded bg-gray-200 hover:bg-gray-300 text-gray-900 font-medium"
          >
            {list.errorRetry}
          </button>
        </div>
      )}

      {!isLoading && !isError && items.length === 0 && <p className={styles.empty()}>{list.empty}</p>}

      {!isLoading && !isError && items.length > 0 && (
        <ul data-testid="products-list" className={styles.grid()}>
          {items.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} onClick={() => router.push(`/products/${product.id}`)} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
