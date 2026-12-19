import ButtonLink from '../components/ButtonLink'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import styles from './NotFound.module.css'

function NotFound() {
  useDocumentTitle('Page not found')

  return (
    <section className={`container ${styles.wrapper}`}>
      <h1>Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <ButtonLink to="/">Back to home</ButtonLink>
    </section>
  )
}

export default NotFound
