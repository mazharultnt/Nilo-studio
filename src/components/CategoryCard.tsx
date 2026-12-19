import { Link } from 'react-router-dom'
import type { Category } from '../types/product'
import SmartImage from './SmartImage'
import styles from './CategoryCard.module.css'

interface CategoryCardProps {
  category: Category
}

function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link to={`/shop?category=${category.slug}`} className={styles.card}>
      <div className={styles.media}>
        <SmartImage src={category.image} alt="" width={1200} height={900} />
      </div>
      <div className={styles.body}>
        <h3>{category.name}</h3>
        <p>{category.blurb}</p>
      </div>
    </Link>
  )
}

export default CategoryCard
