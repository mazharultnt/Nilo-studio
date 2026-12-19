import ButtonLink from '../components/ButtonLink'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { formatPrice } from '../utils/format'
import { loadOrder } from '../utils/order'
import styles from './OrderSuccess.module.css'

function OrderSuccess() {
  useDocumentTitle('Order placed')
  const order = loadOrder()

  if (!order) {
    return (
      <section className={`container ${styles.wrapper}`}>
        <h1>No recent order</h1>
        <p>There is no order to show. Start from the shop.</p>
        <ButtonLink to="/shop">Browse the shop</ButtonLink>
      </section>
    )
  }

  const date = new Date(order.placedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <section className={`container ${styles.wrapper}`} aria-labelledby="success-title">
      <svg className={styles.check} viewBox="0 0 52 52" aria-hidden="true">
        <circle cx="26" cy="26" r="24" />
        <path d="M15 27l8 8 14-16" />
      </svg>
      <h1 id="success-title">Thank you, {order.customerName.split(' ')[0]}!</h1>
      <p className={styles.lead}>
        Your demo order <strong>{order.number}</strong> is confirmed. Nothing will be shipped and no
        email is sent, because Nilo Studio is a practice project.
      </p>

      <div className={styles.card}>
        <p className={styles.meta}>
          Placed on {date} · Delivery to {order.city} ·{' '}
          {order.payment === 'cod' ? 'Cash on delivery' : 'Bank transfer'}
        </p>
        <ul>
          {order.lines.map((line) => (
            <li key={line.id}>
              <span>
                {line.name} <small>× {line.quantity}</small>
              </span>
              <span>{formatPrice(line.price * line.quantity)}</span>
            </li>
          ))}
        </ul>
        <p className={styles.total}>
          <span>Total</span>
          <span>{formatPrice(order.total)}</span>
        </p>
      </div>

      <ButtonLink to="/shop">Continue shopping</ButtonLink>
    </section>
  )
}

export default OrderSuccess
