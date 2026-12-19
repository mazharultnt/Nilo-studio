import type { ReactNode } from 'react'
import { useReveal } from '../hooks/useReveal'
import styles from './Reveal.module.css'

interface RevealProps {
  children: ReactNode
  delay?: number // in milliseconds, used to stagger items
  className?: string
}

// Fades and slides its children up when they scroll into view.
function Reveal({ children, delay = 0, className = '' }: RevealProps) {
  const { ref, visible } = useReveal<HTMLDivElement>()

  return (
    <div
      ref={ref}
      className={`${styles.reveal} ${visible ? styles.visible : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

export default Reveal
