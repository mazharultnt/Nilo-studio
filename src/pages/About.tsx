import ButtonLink from '../components/ButtonLink'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import SmartImage from '../components/SmartImage'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import styles from './About.module.css'

const values = [
  {
    title: 'Simple shapes',
    text: 'Mugs, bowls, vases, plates, a teapot and a planter. A small range keeps the design clean.',
  },
  {
    title: 'Two colors',
    text: 'Cream and navy only. The same palette is used for the product photos and the website.',
  },
  {
    title: 'Clear and honest',
    text: 'Everything is labelled as demo, so nobody can mistake this practice store for a real one.',
  },
]

const buildNotes = [
  'React + TypeScript with Vite, and React Router for pages.',
  'Plain CSS Modules and CSS variables as a small design system. No UI library.',
  'Cart and wishlist use React Context and are saved in localStorage.',
  'Shop filters live in the URL, so a filtered page can be shared.',
  'Forms are validated by hand, with clear error messages for keyboard and screen reader users.',
  'Loading, empty and error states are built for the shop page.',
]

function About() {
  useDocumentTitle('About')

  return (
    <>
      <section className={`container ${styles.intro}`}>
        <h1>About Nilo Studio</h1>
        <p>
          Nilo Studio is a made-up ceramic brand. I built it to practice front-end development and to
          show how I structure a real-feeling project from start to finish.
        </p>
      </section>

      <section className="container">
        <div className={styles.story}>
          <Reveal>
            <div className={styles.image}>
              <SmartImage
                src="/images/about.webp"
                alt="A ceramic work table with clay tools and navy and cream pots"
                width={1536}
                height={1024}
              />
            </div>
          </Reveal>
          <Reveal delay={150}>
            <h2>The idea</h2>
            <p>
              The brand, the products, the prices and the reviews are all invented. The pictures were
              made with AI, using one small color palette so the whole site feels calm and consistent.
            </p>
            <p>
              Nothing here can be bought. The cart, wishlist and checkout work like a real store, but
              no order is sent anywhere.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="values-title">
        <div className="container">
          <div id="values-title">
            <SectionHeading title="What guided the design" />
          </div>
          <ul className={styles.values}>
            {values.map((value, index) => (
              <li key={value.title}>
                <Reveal delay={index * 120} className={styles.valueWrap}>
                  <div className={styles.value}>
                    <h3>{value.title}</h3>
                    <p>{value.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`section ${styles.build}`} aria-labelledby="build-title">
        <div className="container">
          <div id="build-title">
            <SectionHeading
              title="How this project was built"
              subtitle="A short list of what I practiced."
            />
          </div>
          <ul className={styles.notes}>
            {buildNotes.map((note, index) => (
              <li key={note}>
                <Reveal delay={(index % 3) * 80}>{note}</Reveal>
              </li>
            ))}
          </ul>
          <div className={styles.cta}>
            <ButtonLink to="/contact">Get in touch</ButtonLink>
            <ButtonLink to="/shop" variant="outline">
              Visit the demo shop
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}

export default About
