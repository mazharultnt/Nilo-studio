import { Link } from 'react-router-dom'
import ButtonLink from '../components/ButtonLink'
import SmartImage from '../components/SmartImage'
import { MAX_QUANTITY } from '../context/cartContext'
import { useCart } from '../hooks/useCart'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { formatPrice } from '../utils/format'
import styles from './Cart.module.css'

function Cart() {
  useDocumentTitle('Cart')
  const { lines, count, subtotal, setQuantity, removeItem, clearCart } = useCart()

  if (lines.length === 0) {
    return (
      <section className={`container ${styles.empty}`}>
        <h1>Your cart is empty</h1>
        <p>Add a few pieces from the demo shop and they will show up here.</p>
        <ButtonLink to="/shop">Browse the shop</ButtonLink>
      </section>
    )
  }

  return (
    <div className="container">
      <header className={styles.header}>
        <h1>Your cart</h1>
        <p>
          {count} {count === 1 ? 'item' : 'items'}
        </p>
      </header>

      <div className={styles.layout}>
        <ul className={styles.lines}>
          {lines.map(({ product, quantity }) => (
            <li key={product.id} className={styles.line}>
              <Link to={`/product/${product.id}`} className={styles.thumb}>
                <SmartImage src={product.image} alt={product.name} width={200} height={200} />
              </Link>

              <div className={styles.info}>
                <Link to={`/product/${product.id}`} className={styles.name}>
                  {product.name}
                </Link>
                <p className={styles.unit}>{formatPrice(product.price)} each</p>

                <div className={styles.controls}>
                  <div className={styles.stepper} role="group" aria-label={`Quantity for ${product.name}`}>
                    <button
                      type="button"
                      aria-label={`Decrease quantity of ${product.name}`}
                      disabled={quantity <= 1}
                      onClick={() => setQuantity(product.id, quantity - 1)}
                    >
                      −
                    </button>
                    <span aria-live="polite">{quantity}</span>
                    <button
                      type="button"
                      aria-label={`Increase quantity of ${product.name}`}
                      disabled={quantity >= MAX_QUANTITY}
                      onClick={() => setQuantity(product.id, quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  <button type="button" className={styles.remove} onClick={() => removeItem(product.id)}>
                    Remove
                  </button>
                </div>
              </div>

              <p className={styles.total}>{formatPrice(product.price * quantity)}</p>
            </li>
          ))}
        </ul>

        <aside className={styles.summary} aria-labelledby="summary-title">
          <h2 id="summary-title">Order summary</h2>
          <dl>
            <div>
              <dt>Subtotal</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            <div>
              <dt>Shipping</dt>
              <dd>Free (demo)</dd>
            </div>
            <div className={styles.grand}>
              <dt>Total</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
          </dl>
          <ButtonLink to="/checkout">Go to checkout</ButtonLink>
          <button type="button" className={styles.clear} onClick={clearCart}>
            Clear cart
          </button>
          <p className={styles.note}>Demo store: no real payment is taken.</p>
        </aside>
      </div>
    </div>
  )
}

export default Cart
