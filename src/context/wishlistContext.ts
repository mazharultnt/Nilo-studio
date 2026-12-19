import { createContext } from 'react'

export interface WishlistApi {
  ids: string[]
  has: (productId: string) => boolean
  toggle: (productId: string) => void
}

export const WishlistContext = createContext<WishlistApi | null>(null)
