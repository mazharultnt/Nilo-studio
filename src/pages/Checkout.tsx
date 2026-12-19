import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import ButtonLink from '../components/ButtonLink'
import ErrorSummary from '../components/ErrorSummary'
import FormField from '../components/FormField'
import { useCart } from '../hooks/useCart'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import type { Order } from '../types/order'
import { formatPrice } from '../utils/format'
import { createOrderNumber, saveOrder } from '../utils/order'
import { isEmail, isFilled, isPhone, type FormErrors } from '../utils/validators'
import styles from './Checkout.module.css'

type Field = 'fullName' | 'email' | 'phone' | 'address' | 'city' | 'postalCode'

interface Values {
  fullName: string
  email: string
  phone: string
  address: string
  city: string
  postalCode: string
  payment: 'cod' | 'bank'
}

const emptyValues: Values = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  postalCode: '',
  payment: 'cod',
}

function validate(values: Values): FormErrors<Field> {
  const errors: FormErrors<Field> = {}
  if (!isFilled(values.fullName, 2)) errors.fullName = 'Enter your full name'
  if (!isEmail(values.email)) errors.email = 'Enter a valid email, like name@example.com'
  if (!isPhone(values.phone)) errors.phone = 'Enter a phone number with 7 to 15 digits'
  if (!isFilled(values.address, 5)) errors.address = 'Enter your street address'
  if (!isFilled(values.city, 2)) errors.city = 'Enter your city'
  if (!/^[A-Za-z0-9\s-]{3,10}$/.test(values.postalCode.trim())) {
    errors.postalCode = 'Enter a postal code (3 to 10 letters or numbers)'
  }
  return errors
}

function Checkout() {
  useDocumentTitle('Checkout')
  const navigate = useNavigate()
  const { lines, subtotal, clearCart } = useCart()

  const [values, setValues] = useState<Values>(emptyValues)
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({})
  const [submitted, setSubmitted] = useState(false)
  const [placing, setPlacing] = useState(false)
  const summaryRef = useRef<HTMLDivElement>(null)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const errors = validate(values)
  const errorList = (Object.keys(errors) as Field[]).map((field) => ({
    field,
    message: errors[field] as string,
  }))

  function setField(field: keyof Values, value: string) {
    setValues((current) => ({ ...current, [field]: value }))
  }

  // Show a field's error only after the person has left it, or after pressing submit
  function errorFor(field: Field) {
    return touched[field] || submitted ? errors[field] : undefined
  }

  function fieldProps(field: Field) {
    return {
      id: field,
      value: values[field],
      onChange: (value: string) => setField(field, value),
      onBlur: () => setTouched((current) => ({ ...current, [field]: true })),
      error: errorFor(field),
    }
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setSubmitted(true)

    if (errorList.length > 0) {
      // wait for the summary to render, then move focus to it
      window.setTimeout(() => summaryRef.current?.focus(), 0)
      return
    }

    setPlacing(true)
    // pretend to talk to a server for a moment
    timer.current = window.setTimeout(() => {
      const order: Order = {
        number: createOrderNumber(),
        placedAt: new Date().toISOString(),
        customerName: values.fullName.trim(),
        city: values.city.trim(),
        payment: values.payment,
        lines: lines.map(({ product, quantity }) => ({
          id: product.id,
          name: product.name,
          price: product.price,
          quantity,
        })),
        total: subtotal,
      }
      saveOrder(order)
      clearCart()
      navigate('/order-success')
    }, 900)
  }

  if (lines.length === 0 && !placing) {
    return (
      <section className={`container ${styles.empty}`}>
        <h1>Nothing to check out</h1>
        <p>Your cart is empty. Add something from the shop first.</p>
        <ButtonLink to="/shop">Browse the shop</ButtonLink>
      </section>
    )
  }

  return (
    <div className="container">
      <header className={styles.header}>
        <h1>Checkout</h1>
        <p className={styles.demo}>
          Demo only. No order is sent and no payment is taken, so please do not enter real personal
          details.
        </p>
      </header>

      <div className={styles.layout}>
        <form onSubmit={handleSubmit} noValidate className={styles.form} aria-busy={placing}>
          <ErrorSummary ref={summaryRef} errors={submitted ? errorList : []} />

          <fieldset className={styles.group}>
            <legend>Contact</legend>
            <FormField {...fieldProps('fullName')} label="Full name" autoComplete="name" />
            <div className={styles.two}>
              <FormField {...fieldProps('email')} label="Email" type="email" autoComplete="email" />
              <FormField {...fieldProps('phone')} label="Phone" type="tel" autoComplete="tel" />
            </div>
          </fieldset>

          <fieldset className={styles.group}>
            <legend>Delivery address</legend>
            <FormField
              {...fieldProps('address')}
              label="Street address"
              autoComplete="street-address"
            />
            <div className={styles.two}>
              <FormField {...fieldProps('city')} label="City" autoComplete="address-level2" />
              <FormField
                {...fieldProps('postalCode')}
                label="Postal code"
                autoComplete="postal-code"
              />
            </div>
          </fieldset>

          <fieldset className={styles.group}>
            <legend>Payment method (demo)</legend>
            <label className={styles.radio}>
              <input
                type="radio"
                name="payment"
                checked={values.payment === 'cod'}
                onChange={() => setField('payment', 'cod')}
              />
              <span>
                <strong>Cash on delivery</strong>
                <small>Pretend you pay when the order arrives.</small>
              </span>
            </label>
            <label className={styles.radio}>
              <input
                type="radio"
                name="payment"
                checked={values.payment === 'bank'}
                onChange={() => setField('payment', 'bank')}
              />
              <span>
                <strong>Bank transfer</strong>
                <small>No card or bank details are collected here.</small>
              </span>
            </label>
          </fieldset>

          <button type="submit" className={styles.submit} disabled={placing}>
            {placing ? 'Placing order...' : `Place order (${formatPrice(subtotal)})`}
          </button>
          <Link to="/cart" className={styles.back}>
            Back to cart
          </Link>
        </form>

        <aside className={styles.summary} aria-labelledby="checkout-summary">
          <h2 id="checkout-summary">Your order</h2>
          <ul>
            {lines.map(({ product, quantity }) => (
              <li key={product.id}>
                <span>
                  {product.name} <small>× {quantity}</small>
                </span>
                <span>{formatPrice(product.price * quantity)}</span>
              </li>
            ))}
          </ul>
          <dl>
            <div>
              <dt>Shipping</dt>
              <dd>Free (demo)</dd>
            </div>
            <div className={styles.grand}>
              <dt>Total</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  )
}

export default Checkout
