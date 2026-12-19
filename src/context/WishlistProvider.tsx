import { useCallback, useMemo, type ReactNode } from 'react'
import { getProductById } from '../data/products'
import { usePersistentState } from '../hooks/usePersistentState'
import { useToast } from '../hooks/useToast'
import { WishlistContext } from './wishlistContext'

const STORAGE_KEY = 'nilo-wishlist'

function cleanWishlist(raw: unknown): string[] {
  if (!Array.isArray(raw)) return []
  const ids = raw.filter((id): id is string => typeof id === 'string' && getProductById(id) !== undefined)
  return [...new Set(ids)]
}

function WishlistProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = usePersistentState<string[]>(STORAGE_KEY, cleanWishlist)
  const { showToast } = useToast()

  const has = useCallback((productId: string) => ids.includes(productId), [ids])

  const toggle = useCallback(
    (productId: string) => {
      const product = getProductById(productId)
      if (!product) return
      if (ids.includes(productId)) {
        setIds(ids.filter((id) => id !== productId))
        showToast('Removed from wishlist')
      } else {
        setIds([...ids, productId])
        showToast(`${product.name} saved to wishlist`)
      }
    },
    [ids, setIds, showToast],
  )

  const api = useMemo(() => ({ ids, has, toggle }), [ids, has, toggle])

  return <WishlistContext.Provider value={api}>{children}</WishlistContext.Provider>
}

export default WishlistProvider
