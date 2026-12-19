import ButtonLink from '../components/ButtonLink'
import CategoryCard from '../components/CategoryCard'
import Features from '../components/Features'
import Hero from '../components/Hero'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/Reveal'
import Reviews from '../components/Reviews'
import SectionHeading from '../components/SectionHeading'
import SmartImage from '../components/SmartImage'
import { categories } from '../data/categories'
import { getFeaturedProducts } from '../data/products'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import styles from './Home.module.css'

function Home() {
  useDocumentTitle('')
  const featured = getFeaturedProducts()

  return (
    <>
      <Hero />
      <Features />

      <section className="section" aria-labelledby="categories-title">
        <div className="container">
          <div id="categories-title">
            <SectionHeading title="Shop by category" subtitle="Three simple shapes to start with." />
          </div>
          <ul className={styles.categoryGrid}>
            {categories.map((category, index) => (
              <li key={category.slug}>
                <Reveal delay={index * 120}>
                  <CategoryCard category={category} />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`section ${styles.featured}`} aria-labelledby="featured-title">
        <div className="container">
          <div id="featured-title">
            <SectionHeading
              title="Featured pieces"
              subtitle="A few favorites from the demo collection."
            />
          </div>
          <ul className={styles.productGrid}>
            {featured.map((product, index) => (
              <li key={product.id}>
                <Reveal delay={(index % 3) * 100}>
                  <ProductCard product={product} />
                </Reveal>
              </li>
            ))}
          </ul>
          <div className={styles.center}>
            <ButtonLink to="/shop" variant="outline">
              View all products
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="story-title">
        <div className={`container ${styles.story}`}>
          <Reveal>
            <div className={styles.storyImage}>
              <SmartImage
                src="/images/about.webp"
                alt="A ceramic work table with clay tools and navy and cream pots"
                width={1536}
                height={1024}
              />
            </div>
          </Reveal>
          <Reveal delay={150}>
            <h2 id="story-title" className={styles.storyTitle}>
              A small, honest demo
            </h2>
            <p className={styles.storyText}>
              Nilo Studio is not a real shop. I built it to practice React, TypeScript and clean
              front-end design. The brand, products and prices are all invented, and the pictures
              were made with AI.
            </p>
            <ButtonLink to="/about">Read more</ButtonLink>
          </Reveal>
        </div>
      </section>

      <Reviews />
    </>
  )
}

export default Home
