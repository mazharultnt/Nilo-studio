import type { CategorySlug, Product } from '../types/product'

export type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'name-asc'
export type PriceId = 'any' | 'under-20' | '20-40' | '40-plus'

export const sortOptions: { id: SortKey; label: string }[] = [
  { id: 'featured', label: 'Featured' },
  { id: 'price-asc', label: 'Price: low to high' },
  { id: 'price-desc', label: 'Price: high to low' },
  { id: 'name-asc', label: 'Name: A to Z' },
]

// min is included, max is not included
export const priceRanges: { id: PriceId; label: string; min: number; max: number }[] = [
  { id: 'any', label: 'Any price', min: 0, max: Infinity },
  { id: 'under-20', label: 'Under $20', min: 0, max: 20 },
  { id: '20-40', label: '$20 to $39', min: 20, max: 40 },
  { id: '40-plus', label: '$40 and up', min: 40, max: Infinity },
]

export interface Filters {
  query: string
  category: CategorySlug | 'all'
  price: PriceId
  inStockOnly: boolean
  sort: SortKey
}

export function filterProducts(items: Product[], filters: Filters): Product[] {
  const range = priceRanges.find((r) => r.id === filters.price) ?? priceRanges[0]
  const terms = filters.query.toLowerCase().split(/\s+/).filter(Boolean)

  const result = items.filter((product) => {
    if (filters.category !== 'all' && product.category !== filters.category) return false
    if (product.price < range.min || product.price >= range.max) return false
    if (filters.inStockOnly && !product.inStock) return false

    // every word the user typed must appear somewhere in the product text
    const text = `${product.name} ${product.description} ${product.category}`.toLowerCase()
    return terms.every((term) => text.includes(term))
  })

  return sortProducts(result, filters.sort)
}

function sortProducts(items: Product[], sort: SortKey): Product[] {
  const copy = [...items]
  switch (sort) {
    case 'price-asc':
      return copy.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return copy.sort((a, b) => b.price - a.price)
    case 'name-asc':
      return copy.sort((a, b) => a.name.localeCompare(b.name))
    default:
      // featured first, the rest keep their original order
      return copy.sort((a, b) => Number(b.featured) - Number(a.featured))
  }
}
