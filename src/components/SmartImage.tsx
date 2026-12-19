import { useState } from 'react'
import styles from './SmartImage.module.css'

interface SmartImageProps {
  src: string
  alt: string
  className?: string
  loading?: 'lazy' | 'eager'
  width?: number
  height?: number
}

// Shows a soft placeholder if the image file is missing, so the layout never breaks.
function SmartImage({ src, alt, className = '', loading = 'lazy', width, height }: SmartImageProps) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div className={`${styles.fallback} ${className}`} role="img" aria-label={alt}>
        <span>Nilo</span>
      </div>
    )
  }

  return (
    <img
      className={className}
      src={src}
      alt={alt}
      loading={loading}
      width={width}
      height={height}
      onError={() => setFailed(true)}
    />
  )
}

export default SmartImage
