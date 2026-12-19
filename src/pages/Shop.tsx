import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import ProductCardSkeleton from '../components/ProductCardSkeleton'
import { shopCategories } from '../data/categories'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useProducts } from '../hooks/useProducts'
import {
  filterProducts,
  priceRanges,
  sortOptions,
  type Filters,
  type PriceId,
  type SortKey,
} from '../utils/filterProducts'
import type { CategorySlug } from '../types/product'
import styles from './Shop.module.css'

const SKELETON_COUNT = 6

function Shop() {
  useDocumentTitle('Shop')
  const [params, setParams] = useSearchParams()
  const { status, products, message, reload } = useProducts(params.get('demo') === 'error')

  // The search box keeps its own text so typing never lags, and copies it to the URL
  const [searchText, setSearchText] = useState(params.get('q') ?? '')

  // All filter values live in the URL, so a filtered page can be shared or refreshed
  const categoryParam = params.get('category')
  const sortParam = params.get('sort')
  const priceParam = params.get('price')

  const filters: Filters = {
    query: searchText,
    category: shopCategories.some((c) => c.slug === categoryParam)
      ? (categoryParam as CategorySlug)
      : 'all',
    sort: sortOptions.some((o) => o.id === sortParam) ? (sortParam as SortKey) : 'featured',
    price: priceRanges.some((r) => r.id === priceParam) ? (priceParam as PriceId) : 'any',
    inStockOnly: params.get('stock') === '1',
  }

  function updateParam(key: string, value: string, defaultValue: string) {
    const next = new URLSearchParams(params)
    if (!value || value === defaultValue) {
      next.delete(key)
    } else {
      next.set(key, value)
    }
    setParams(next, { replace: true })
  }

  function clearFilters() {
    setSearchText('')
    const next = new URLSearchParams()
    if (params.get('demo')) next.set('demo', params.get('demo') as string)
    setParams(next, { replace: true })
  }

  const hasFilters =
    filters.query !== '' ||
    filters.category !== 'all' ||
    filters.price !== 'any' ||
    filters.inStockOnly ||
    filters.sort !== 'featured'

  const visible = filterProducts(products, filters)

  function countIn(slug: CategorySlug) {
    return products.filter((product) => product.category === slug).length
  }

  return (
    <div className="container">
      <header className={styles.header}>
        <h1>Shop</h1>
        <p>All twelve demo products. Search, sort and filter to find a piece.</p>
      </header>

      <div className={styles.toolbar}>
        <div className={styles.row}>
          <div className={`${styles.field} ${styles.search}`}>
            <label htmlFor="search" className="visually-hidden">
              Search products
            </label>
            <input
              id="search"
              type="search"
              placeholder="Search mugs, vases, teapot..."
              value={searchText}
              onChange={(event) => {
                setSearchText(event.target.value)
                updateParam('q', event.target.value, '')
              }}
            />
          </div>
          <div className={styles.field}>
            <label htmlFor="sort">Sort by</label>
            <select
              id="sort"
              value={filters.sort}
              onChange={(event) => updateParam('sort', event.target.value, 'featured')}
            >
              {sortOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className={styles.chips} role="group" aria-label="Filter by category">
          <button
            type="button"
            className={styles.chip}
            aria-pressed={filters.category === 'all'}
            onClick={() => updateParam('category', 'all', 'all')}
          >
            All
          </button>
          {shopCategories.map((category) => (
            <button
              key={category.slug}
              type="button"
              className={styles.chip}
              aria-pressed={filters.category === category.slug}
              onClick={() => updateParam('category', category.slug, 'all')}
            >
              {category.name}
              {status === 'success' && <span className={styles.count}>{countIn(category.slug)}</span>}
            </button>
          ))}
        </div>

        <div className={styles.row}>
          <div className={styles.field}>
            <label htmlFor="price">Price</label>
            <select
              id="price"
              value={filters.price}
              onChange={(event) => updateParam('price', event.target.value, 'any')}
            >
              {priceRanges.map((range) => (
                <option key={range.id} value={range.id}>
                  {range.label}
                </option>
              ))}
            </select>
          </div>

          <label className={styles.check}>
            <input
              type="checkbox"
              checked={filters.inStockOnly}
              onChange={(event) => updateParam('stock', event.target.checked ? '1' : '', '')}
            />
            In stock only
          </label>

          {hasFilters && (
            <button type="button" className={styles.clear} onClick={clearFilters}>
              Clear all
            </button>
          )}
        </div>
      </div>

      <p className={styles.count} aria-live="polite">
        {status === 'success' && `${visible.length} of ${products.length} products`}
        {status === 'loading' && 'Loading products...'}
      </p>

      {status === 'loading' && (
        <ul className={styles.grid} aria-busy="true">
          {Array.from({ length: SKELETON_COUNT }, (_, index) => (
            <li key={index}>
              <ProductCardSkeleton />
            </li>
          ))}
        </ul>
      )}

      {status === 'error' && (
        <div className={styles.state} role="alert">
          <h2>Something went wrong</h2>
          <p>{message}</p>
          <button type="button" className={styles.action} onClick={reload}>
            Try again
          </button>
        </div>
      )}

      {status === 'success' && visible.length === 0 && (
        <div className={styles.state}>
          <h2>No products found</h2>
          <p>Try a different word, or remove some filters.</p>
          <button type="button" className={styles.action} onClick={clearFilters}>
            Clear all filters
          </button>
        </div>
      )}

      {status === 'success' && visible.length > 0 && (
        <ul className={styles.grid}>
          {visible.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Shop
