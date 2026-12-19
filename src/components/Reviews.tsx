import { reviews } from '../data/reviews'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import styles from './Reviews.module.css'

function Reviews() {
  return (
    <section className="section" aria-labelledby="reviews-title">
      <div className="container">
        <div id="reviews-title">
          <SectionHeading
            title="What people might say"
            subtitle="Demo reviews written for this practice project. No real customers."
          />
        </div>
        <ul className={styles.grid}>
          {reviews.map((review, index) => (
            <li key={review.id}>
              <Reveal delay={index * 120} className={styles.wrap}>
                <figure className={styles.card}>
                  <blockquote>{review.text}</blockquote>
                  <figcaption>
                    <strong>{review.name}</strong>
                    <span>{review.product}</span>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Reviews
