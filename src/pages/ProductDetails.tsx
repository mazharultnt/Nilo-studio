import { Link, useParams } from 'react-router-dom'
import AddToCartButton from '../components/AddToCartButton'
import ButtonLink from '../components/ButtonLink'
import ProductCard from '../components/ProductCard'
import SectionHeading from '../components/SectionHeading'
import SmartImage from '../components/SmartImage'
import WishlistButton from '../components/WishlistButton'
import { getCategoryName } from '../data/categories'
import { getProductById, getRelatedProducts } from '../data/products'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { formatPrice } from '../utils/format'
import styles from './ProductDetails.module.css'

function ProductDetails() {
  const { id } = useParams()
  const product = id ? getProductById(id) : undefined
  useDocumentTitle(product ? product.name : 'Product not found')

  if (!product) {
    return (
      <section className={`container ${styles.missing}`}>
        <h1>Product not found</h1>
        <p>We could not find that product. It may have been removed from the demo.</p>
        <ButtonLink to="/shop">Back to shop</ButtonLink>
      </section>
    )
  }

  const related = getRelatedProducts(product)
  const categoryName = getCategoryName(product.category)

  return (
    <div className="container">
      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <ol>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/shop">Shop</Link>
          </li>
          <li aria-current="page">{product.name}</li>
        </ol>
      </nav>

      <div className={styles.layout}>
        <div className={styles.image}>
          <SmartImage
            src={product.image}
            alt={product.name}
            loading="eager"
            width={1254}
            height={1254}
          />
        </div>

        <div className={styles.info}>
          <Link to={`/shop?category=${product.category}`} className={styles.category}>
            {categoryName}
          </Link>
          <h1>{product.name}</h1>
          <p className={styles.price}>{formatPrice(product.price)}</p>
          <p className={product.inStock ? styles.stock : `${styles.stock} ${styles.out}`}>
            {product.inStock ? 'In stock (demo)' : 'Sold out (demo)'}
          </p>
          <p className={styles.description}>{product.description}</p>

          <dl className={styles.details}>
            <div>
              <dt>Category</dt>
              <dd>{categoryName}</dd>
            </div>
            <div>
              <dt>Colors</dt>
              <dd>Cream and navy</dd>
            </div>
            <div>
              <dt>Product ID</dt>
              <dd>{product.id}</dd>
            </div>
          </dl>

          <p className={styles.notice}>
            This is a demo product from a practice project. It cannot be purchased.
          </p>

          <div className={styles.buttons}>
            <AddToCartButton product={product} />
            <WishlistButton product={product} variant="full" />
          </div>
          <ButtonLink to="/shop" variant="outline">
            Back to shop
          </ButtonLink>
        </div>
      </div>

      {related.length > 0 && (
        <section className={styles.related} aria-labelledby="related-title">
          <div id="related-title">
            <SectionHeading title="You may also like" />
          </div>
          <ul className={styles.relatedGrid}>
            {related.map((item) => (
              <li key={item.id}>
                <ProductCard product={item} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}

export default ProductDetails
