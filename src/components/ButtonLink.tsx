import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import styles from './ButtonLink.module.css'

interface ButtonLinkProps {
  to: string
  children: ReactNode
  variant?: 'primary' | 'outline'
}

function ButtonLink({ to, children, variant = 'primary' }: ButtonLinkProps) {
  return (
    <Link to={to} className={`${styles.button} ${styles[variant]}`}>
      {children}
    </Link>
  )
}

export default ButtonLink
