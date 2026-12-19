import Reveal from './Reveal'
import styles from './Features.module.css'

const features = [
  {
    title: 'Two colors only',
    text: 'Cream and navy. Everything matches, so nothing clashes on your table.',
    icon: (
      <>
        <circle cx="9" cy="12" r="6" />
        <circle cx="15" cy="12" r="6" />
      </>
    ),
  },
  {
    title: 'Made to be used',
    text: 'Simple shapes and sturdy glazes designed for daily meals (demo claim).',
    icon: <path d="M5 8h14l-1.5 9a3 3 0 0 1-3 2.5h-5A3 3 0 0 1 6.500 17zM19 10h1.500a2 2 0 0 1 0 4H18" />,
  },
  {
    title: 'Small batches',
    text: 'A tiny made-up catalog. Twelve products, all invented for this project.',
    icon: <path d="M4 7l8-4 8 4-8 4zM4 12l8 4 8-4M4 17l8 4 8-4" />,
  },
  {
    title: 'Honest demo',
    text: 'No checkout, no shipping, no real orders. Just good front-end practice.',
    icon: <path d="M12 3l8 3v6c0 4.500-3.200 7.800-8 9-4.800-1.200-8-4.500-8-9V6zM9 12l2.200 2.200L15.500 10" />,
  },
]

function Features() {
  return (
    <section className={styles.strip} aria-label="Why Nilo Studio">
      <div className={`container ${styles.grid}`}>
        {features.map((feature, index) => (
          <Reveal key={feature.title} delay={index * 100}>
            <div className={styles.item}>
              <svg
                className={styles.icon}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {feature.icon}
              </svg>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default Features
