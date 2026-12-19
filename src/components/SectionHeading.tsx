import styles from './SectionHeading.module.css'

interface SectionHeadingProps {
  title: string
  subtitle?: string
}

function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <div className={styles.wrapper}>
      <h2 className={styles.title}>{title}</h2>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </div>
  )
}

export default SectionHeading
