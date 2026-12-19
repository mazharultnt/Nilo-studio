import ButtonLink from '../components/ButtonLink'
import ProductCard from '../components/ProductCard'
import { getProductById } from '../data/products'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useWishlist } from '../hooks/useWishlist'
import type { Product } from '../types/product'
import styles from './Wishlist.module.css'

function Wishlist() {
  useDocumentTitle('Wishlist')
  const { ids } = useWishlist()

  const saved = ids.flatMap((id) => {
    const product = getProductById(id)
    return product ? [product] : []
  }) satisfies Product[]

  if (saved.length === 0) {
    return (
      <section className={`container ${styles.empty}`}>
        <h1>Your wishlist is empty</h1>
        <p>Tap the heart on any product to save it here for later.</p>
        <ButtonLink to="/shop">Browse the shop</ButtonLink>
      </section>
    )
  }

  return (
    <div className="container">
      <header className={styles.header}>
        <h1>Wishlist</h1>
        <p>
          {saved.length} saved {saved.length === 1 ? 'piece' : 'pieces'}
        </p>
      </header>
      <ul className={styles.grid}>
        {saved.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Wishlist
