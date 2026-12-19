import type { Product } from '../types/product'
import { products } from './products'

// Pretends to be a server request, so we can practice loading and error states.
export function fetchProducts(shouldFail = false): Promise<Product[]> {
  return new Promise((resolve, reject) => {
    window.setTimeout(() => {
      if (shouldFail) {
        reject(new Error('Could not load products. This is a demo error.'))
      } else {
        resolve(products)
      }
    }, 700)
  })
}
