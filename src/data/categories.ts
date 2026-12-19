import type { Category, CategorySlug } from '../types/product'

export const categories: Category[] = [
  {
    slug: 'mugs',
    name: 'Mugs',
    blurb: 'For slow mornings',
    image: '/images/cat-mugs.webp',
  },
  {
    slug: 'bowls',
    name: 'Bowls',
    blurb: 'For every meal',
    image: '/images/cat-bowls.webp',
  },
  {
    slug: 'vases',
    name: 'Vases',
    blurb: 'For a quiet shelf',
    image: '/images/cat-vases.webp',
  },
]

// Every category used by the shop filter (the home page only shows the first three)
export const shopCategories: { slug: CategorySlug; name: string }[] = [
  { slug: 'mugs', name: 'Mugs' },
  { slug: 'bowls', name: 'Bowls' },
  { slug: 'vases', name: 'Vases' },
  { slug: 'plates', name: 'Plates' },
  { slug: 'teapots', name: 'Teapots' },
  { slug: 'planters', name: 'Planters' },
]

export function getCategoryName(slug: CategorySlug): string {
  return shopCategories.find((category) => category.slug === slug)?.name ?? slug
}
