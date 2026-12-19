import { useWishlist } from '../hooks/useWishlist'
import type { Product } from '../types/product'
import styles from './WishlistButton.module.css'

interface WishlistButtonProps {
  product: Product
  variant?: 'icon' | 'full'
  className?: string
}

function WishlistButton({ product, variant = 'icon', className = '' }: WishlistButtonProps) {
  const { has, toggle } = useWishlist()
  const saved = has(product.id)

  return (
    <button
      type="button"
      className={`${styles.button} ${styles[variant]} ${className}`}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
      onClick={() => toggle(product.id)}
    >
      <svg viewBox="0 0 24 24" className={styles.heart} aria-hidden="true">
        <path d="M12 20.5s-7.500-4.600-9.200-9.300C1.600 7.900 3.600 5 6.700 5c2 0 3.500 1.100 5.300 3.200C13.800 6.100 15.300 5 17.300 5c3.100 0 5.100 2.900 3.900 6.200-1.700 4.700-9.200 9.300-9.200 9.300z" />
      </svg>
      {variant === 'full' && <span>{saved ? 'Saved to wishlist' : 'Save to wishlist'}</span>}
    </button>
  )
}

export default WishlistButton
