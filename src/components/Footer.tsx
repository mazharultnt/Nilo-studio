import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div>
          <p className={styles.brand}>Nilo Studio</p>
          <p className={styles.muted}>
            A made-up ceramic brand for a front-end practice project. Products, prices and reviews are
            sample data.
          </p>
        </div>

        <nav aria-label="Footer">
          <p className={styles.heading}>Pages</p>
          <ul>
            <li>
              <Link to="/shop">Shop</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
            <li>
              <Link to="/cart">Cart</Link>
            </li>
            <li>
              <Link to="/wishlist">Wishlist</Link>
            </li>
          </ul>
        </nav>

        <div>
          <p className={styles.heading}>Built by</p>
          <p className={styles.muted}>
            <a href="https://github.com/mazharultnt" target="_blank" rel="noreferrer">
              Mazharul Islam
            </a>
            <br />
            React + TypeScript + Vite
          </p>
        </div>
      </div>
      <p className={styles.legal}>Demo project, 2026. Not a real store.</p>
    </footer>
  )
}

export default Footer
