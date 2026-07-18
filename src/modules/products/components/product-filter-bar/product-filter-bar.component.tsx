'use client'

import { useLocale } from '@/shared/i18n'

import { CATEGORIES } from '../../constants'
import { styles } from './product-filter-bar.styles'
import type { ProductFilterBarParams } from './product-filter-bar.types'

export const ProductFilterBar = ({ search = '', category = '', onChange, onClear }: ProductFilterBarParams) => {
  const { filters, categories } = useLocale('products')
  const categoriesMap = categories as Record<string, string>
  return (
    <div className={styles.container()}>
      <label className={styles.searchField()} htmlFor="products-search">
        {filters.searchLabel}
        <input
          id="products-search"
          type="text"
          value={search}
          placeholder={filters.searchPlaceholder}
          onChange={(event) => onChange({ key: 'search', value: event.target.value })}
          className={styles.input()}
        />
      </label>
      <label className={styles.categoryField()} htmlFor="products-category">
        {filters.categoryLabel}
        <select
          id="products-category"
          value={category}
          onChange={(event) => onChange({ key: 'category', value: event.target.value })}
          className={styles.select()}
        >
          <option value="">{filters.categoryAll}</option>
          {CATEGORIES.LIST.map((slug) => (
            <option key={slug} value={slug}>
              {categoriesMap[slug] ?? slug}
            </option>
          ))}
        </select>
      </label>
      <button 
        type="button" 
        onClick={onClear}
        className="inline-flex px-4 py-2 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-900 font-medium"
      >
        {filters.clearAll}
      </button>
    </div>
  )
}
