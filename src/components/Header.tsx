import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../hooks/useCart'
import { useWishlist } from '../hooks/useWishlist'
import styles from './Header.module.css'

const links = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { count } = useCart()
  const { ids } = useWishlist()

  // Add a soft shadow once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu with the Escape key
  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <Link
          to="/"
          className={styles.logo}
          aria-label="Nilo Studio, home"
          onClick={() => setMenuOpen(false)}
        >
          Nilo<span>Studio</span>
        </Link>

        <nav
          id="main-nav"
          className={`${styles.nav} ${menuOpen ? styles.open : ''}`}
          aria-label="Main"
        >
          <ul>
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) => (isActive ? styles.active : '')}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.right}>
          <NavLink
            to="/wishlist"
            className={styles.iconLink}
            aria-label={`Wishlist, ${ids.length} ${ids.length === 1 ? 'item' : 'items'}`}
            onClick={() => setMenuOpen(false)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 20.500s-7.500-4.600-9.200-9.300C1.600 7.900 3.600 5 6.700 5c2 0 3.500 1.100 5.300 3.200C13.800 6.100 15.300 5 17.300 5c3.100 0 5.100 2.900 3.900 6.200-1.700 4.700-9.200 9.300-9.200 9.300z" />
            </svg>
            {ids.length > 0 && <span className={styles.badge}>{ids.length}</span>}
          </NavLink>

          <NavLink
            to="/cart"
            className={styles.iconLink}
            aria-label={`Cart, ${count} ${count === 1 ? 'item' : 'items'}`}
            onClick={() => setMenuOpen(false)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 4h2.500l2 11h10.500l2-8H6.500M9 20a1 1 0 1 0 0 .01M17 20a1 1 0 1 0 0 .01" />
            </svg>
            {count > 0 && (
              <span key={count} className={styles.badge}>
                {count}
              </span>
            )}
          </NavLink>

          <button
            type="button"
            className={styles.toggle}
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="visually-hidden">{menuOpen ? 'Close menu' : 'Open menu'}</span>
            <span className={styles.bars} aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
