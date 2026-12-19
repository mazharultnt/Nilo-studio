export type CategorySlug = 'mugs' | 'bowls' | 'vases' | 'plates' | 'teapots' | 'planters'

export interface Product {
  id: string
  name: string
  category: CategorySlug
  price: number
  description: string
  image: string
  featured: boolean
  inStock: boolean
}

export interface Category {
  slug: CategorySlug
  name: string
  blurb: string
  image: string
}
