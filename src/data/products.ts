import type { Product } from '../types/product'

// DEMO DATA: every product, price and description below is made up for this practice project.
export const products: Product[] = [
  {
    id: 'navy-mug',
    name: 'Navy Glaze Mug',
    category: 'mugs',
    price: 18,
    description: 'A deep navy mug with a glossy glaze and a comfortable round handle.',
    image: '/images/products/navy-mug.webp',
    featured: true,
    inStock: true,
  },
  {
    id: 'cream-mug',
    name: 'Cream Mug, Navy Handle',
    category: 'mugs',
    price: 18,
    description: 'Warm cream stoneware with a contrasting navy handle.',
    image: '/images/products/cream-mug.webp',
    featured: false,
    inStock: true,
  },
  {
    id: 'stripe-mug',
    name: 'Striped Mug',
    category: 'mugs',
    price: 20,
    description: 'A cream mug with two thin navy stripes, simple and classic.',
    image: '/images/products/stripe-mug.webp',
    featured: true,
    inStock: true,
  },
  {
    id: 'navy-bowl',
    name: 'Navy Serving Bowl',
    category: 'bowls',
    price: 36,
    description: 'A large glossy bowl for salads, fruit or pasta nights.',
    image: '/images/products/navy-bowl.webp',
    featured: true,
    inStock: true,
  },
  {
    id: 'cream-bowl',
    name: 'Cream Rim Bowl',
    category: 'bowls',
    price: 24,
    description: 'A soft cream bowl finished with a thin navy line on the rim.',
    image: '/images/products/cream-bowl.webp',
    featured: false,
    inStock: true,
  },
  {
    id: 'cereal-bowl',
    name: 'Everyday Cereal Bowl',
    category: 'bowls',
    price: 16,
    description: 'Navy outside, cream inside. Sized for breakfast.',
    image: '/images/products/cereal-bowl.webp',
    featured: false,
    inStock: false,
  },
  {
    id: 'tall-vase',
    name: 'Tall Navy Vase',
    category: 'vases',
    price: 42,
    description: 'A slim matte vase that looks good with a single stem.',
    image: '/images/products/tall-vase.webp',
    featured: true,
    inStock: true,
  },
  {
    id: 'round-vase',
    name: 'Round Cream Vase',
    category: 'vases',
    price: 34,
    description: 'A round cream vase with a navy band around the neck.',
    image: '/images/products/round-vase.webp',
    featured: false,
    inStock: true,
  },
  {
    id: 'bud-vase-set',
    name: 'Bud Vase Set of 3',
    category: 'vases',
    price: 48,
    description: 'Three small vases in different shapes, two navy and one cream.',
    image: '/images/products/bud-vase-set.webp',
    featured: true,
    inStock: true,
  },
  {
    id: 'dinner-plate',
    name: 'Navy Rim Dinner Plate',
    category: 'plates',
    price: 22,
    description: 'A cream plate with a wide navy rim. Dishwasher safe (demo claim).',
    image: '/images/products/dinner-plate.webp',
    featured: false,
    inStock: true,
  },
  {
    id: 'teapot',
    name: 'Navy Teapot',
    category: 'teapots',
    price: 58,
    description: 'A round glossy teapot with a lid and a sturdy handle.',
    image: '/images/products/teapot.webp',
    featured: true,
    inStock: true,
  },
  {
    id: 'planter',
    name: 'Cream Planter, Navy Band',
    category: 'planters',
    price: 30,
    description: 'A rounded planter with a wide navy band around the middle.',
    image: '/images/products/planter.webp',
    featured: false,
    inStock: true,
  },
]

export function getFeaturedProducts(): Product[] {
  return products.filter((product) => product.featured)
}

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id)
}

// Other products from the same category first, then featured ones to fill the row
export function getRelatedProducts(product: Product, count = 3): Product[] {
  const sameCategory = products.filter((p) => p.category === product.category && p.id !== product.id)
  const others = products.filter((p) => p.category !== product.category && p.featured)
  return [...sameCategory, ...others].slice(0, count)
}
