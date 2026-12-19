import { forwardRef } from 'react'
import styles from './ErrorSummary.module.css'

interface ErrorSummaryProps {
  errors: { field: string; message: string }[]
}

// Shown after a failed submit. It receives focus so screen reader users hear it first.
const ErrorSummary = forwardRef<HTMLDivElement, ErrorSummaryProps>(function ErrorSummary(
  { errors },
  ref,
) {
  if (errors.length === 0) return null

  return (
    <div ref={ref} tabIndex={-1} role="alert" className={styles.summary}>
      <h2>Please fix {errors.length === 1 ? '1 problem' : `${errors.length} problems`}</h2>
      <ul>
        {errors.map((error) => (
          <li key={error.field}>
            <a href={`#${error.field}`}>{error.message}</a>
          </li>
        ))}
      </ul>
    </div>
  )
})

export default ErrorSummary
