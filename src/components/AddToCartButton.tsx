import { useCart } from '../hooks/useCart'
import type { Product } from '../types/product'
import styles from './AddToCartButton.module.css'

interface AddToCartButtonProps {
  product: Product
  size?: 'small' | 'large'
}

function AddToCartButton({ product, size = 'large' }: AddToCartButtonProps) {
  const { addItem } = useCart()

  return (
    <button
      type="button"
      className={`${styles.button} ${styles[size]}`}
      disabled={!product.inStock}
      onClick={() => addItem(product.id)}
    >
      {product.inStock ? 'Add to cart' : 'Sold out'}
    </button>
  )
}

export default AddToCartButton
