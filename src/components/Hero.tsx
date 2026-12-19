import ButtonLink from './ButtonLink'
import SmartImage from './SmartImage'
import styles from './Hero.module.css'

function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.frame}>
        <SmartImage
          src="/images/hero.webp"
          alt="A navy ceramic mug, bowl and vase on a cream background"
          className={styles.image}
          loading="eager"
          width={1672}
          height={941}
        />
        <div className={styles.content}>
          <div className={styles.text}>
            <p className={styles.eyebrow}>Handmade-style ceramics (demo)</p>
            <h1 id="hero-title">Simple pieces for everyday tables</h1>
            <p className={styles.lead}>
              Mugs, bowls and vases in two colors only: cream and navy. A practice store with sample
              products.
            </p>
            <div className={styles.actions}>
              <ButtonLink to="/shop">Shop the collection</ButtonLink>
              <ButtonLink to="/about" variant="outline">
                Our story
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
