import { useCallback, useMemo, type ReactNode } from 'react'
import { getProductById } from '../data/products'
import { usePersistentState } from '../hooks/usePersistentState'
import { useToast } from '../hooks/useToast'
import { CartContext, MAX_QUANTITY, type CartItem, type CartLine } from './cartContext'

const STORAGE_KEY = 'nilo-cart'

// Keep only items that still exist in the catalog, with a sensible quantity
function cleanCart(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return []
  const items: CartItem[] = []
  for (const entry of raw) {
    if (typeof entry !== 'object' || entry === null) continue
    const { id, quantity } = entry as Partial<CartItem>
    const product = typeof id === 'string' ? getProductById(id) : undefined
    if (!product || !product.inStock) continue
    if (typeof quantity !== 'number' || !Number.isInteger(quantity) || quantity < 1) continue
    if (items.some((item) => item.id === product.id)) continue
    items.push({ id: product.id, quantity: Math.min(quantity, MAX_QUANTITY) })
  }
  return items
}

function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = usePersistentState<CartItem[]>(STORAGE_KEY, cleanCart)
  const { showToast } = useToast()

  const lines = useMemo<CartLine[]>(
    () =>
      items.flatMap((item) => {
        const product = getProductById(item.id)
        return product ? [{ product, quantity: item.quantity }] : []
      }),
    [items],
  )

  const count = lines.reduce((total, line) => total + line.quantity, 0)
  const subtotal = lines.reduce((total, line) => total + line.product.price * line.quantity, 0)

  const addItem = useCallback(
    (productId: string) => {
      const product = getProductById(productId)
      if (!product || !product.inStock) return

      const existing = items.find((item) => item.id === productId)
      if (existing && existing.quantity >= MAX_QUANTITY) {
        showToast(`You can add up to ${MAX_QUANTITY} of each item`)
        return
      }

      setItems(
        existing
          ? items.map((item) => (item.id === productId ? { ...item, quantity: item.quantity + 1 } : item))
          : [...items, { id: productId, quantity: 1 }],
      )
      showToast(`${product.name} added to cart`)
    },
    [items, setItems, showToast],
  )

  const setQuantity = useCallback(
    (productId: string, quantity: number) => {
      const safe = Math.max(1, Math.min(MAX_QUANTITY, Math.round(quantity)))
      setItems((current) => current.map((item) => (item.id === productId ? { ...item, quantity: safe } : item)))
    },
    [setItems],
  )

  const removeItem = useCallback(
    (productId: string) => {
      setItems((current) => current.filter((item) => item.id !== productId))
    },
    [setItems],
  )

  const clearCart = useCallback(() => setItems([]), [setItems])

  const api = useMemo(
    () => ({ lines, count, subtotal, addItem, setQuantity, removeItem, clearCart }),
    [lines, count, subtotal, addItem, setQuantity, removeItem, clearCart],
  )

  return <CartContext.Provider value={api}>{children}</CartContext.Provider>
}

export default CartProvider
