import styles from './ProductCardSkeleton.module.css'

// Grey placeholder shown while products are "loading"
function ProductCardSkeleton() {
  return (
    <div className={styles.card} aria-hidden="true">
      <div className={styles.image} />
      <div className={styles.body}>
        <div className={styles.line} />
        <div className={`${styles.line} ${styles.short}`} />
      </div>
    </div>
  )
}

export default ProductCardSkeleton
