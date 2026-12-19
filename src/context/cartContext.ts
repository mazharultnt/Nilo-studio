import { createContext } from 'react'
import type { Product } from '../types/product'

export interface CartItem {
  id: string
  quantity: number
}

export interface CartLine {
  product: Product
  quantity: number
}

export interface CartApi {
  lines: CartLine[]
  count: number
  subtotal: number
  addItem: (productId: string) => void
  setQuantity: (productId: string, quantity: number) => void
  removeItem: (productId: string) => void
  clearCart: () => void
}

export const MAX_QUANTITY = 10
export const CartContext = createContext<CartApi | null>(null)
