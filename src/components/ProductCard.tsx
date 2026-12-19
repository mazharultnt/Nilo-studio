import { Link } from 'react-router-dom'
import type { Product } from '../types/product'
import { formatPrice } from '../utils/format'
import AddToCartButton from './AddToCartButton'
import SmartImage from './SmartImage'
import WishlistButton from './WishlistButton'
import styles from './ProductCard.module.css'

interface ProductCardProps {
  product: Product
}

function ProductCard({ product }: ProductCardProps) {
  return (
    <article className={styles.card}>
      <Link to={`/product/${product.id}`} className={styles.link}>
        <div className={styles.media}>
          <SmartImage src={product.image} alt={product.name} width={600} height={600} />
          {!product.inStock && <span className={styles.badge}>Sold out</span>}
        </div>
        <div className={styles.body}>
          <h3 className={styles.name}>{product.name}</h3>
          <p className={styles.price}>{formatPrice(product.price)}</p>
        </div>
      </Link>
      <WishlistButton product={product} className={styles.wish} />
      <div className={styles.actions}>
        <AddToCartButton product={product} size="small" />
      </div>
    </article>
  )
}

export default ProductCard
