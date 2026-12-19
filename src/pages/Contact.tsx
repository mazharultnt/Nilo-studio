import { useRef, useState, type FormEvent } from 'react'
import ErrorSummary from '../components/ErrorSummary'
import FormField from '../components/FormField'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { isEmail, isFilled, type FormErrors } from '../utils/validators'
import styles from './Contact.module.css'

type Field = 'name' | 'email' | 'message'
type Values = Record<Field, string>

const emptyValues: Values = { name: '', email: '', message: '' }

function validate(values: Values): FormErrors<Field> {
  const errors: FormErrors<Field> = {}
  if (!isFilled(values.name, 2)) errors.name = 'Enter your name'
  if (!isEmail(values.email)) errors.email = 'Enter a valid email, like name@example.com'
  if (!isFilled(values.message, 10)) errors.message = 'Write a message of at least 10 characters'
  return errors
}

function Contact() {
  useDocumentTitle('Contact')
  const [values, setValues] = useState<Values>(emptyValues)
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({})
  const [submitted, setSubmitted] = useState(false)
  const [sentName, setSentName] = useState<string | null>(null)
  const summaryRef = useRef<HTMLDivElement>(null)

  const errors = validate(values)
  const errorList = (Object.keys(errors) as Field[]).map((field) => ({
    field,
    message: errors[field] as string,
  }))

  function fieldProps(field: Field) {
    return {
      id: field,
      value: values[field],
      onChange: (value: string) => setValues((current) => ({ ...current, [field]: value })),
      onBlur: () => setTouched((current) => ({ ...current, [field]: true })),
      error: touched[field] || submitted ? errors[field] : undefined,
    }
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setSubmitted(true)

    if (errorList.length > 0) {
      window.setTimeout(() => summaryRef.current?.focus(), 0)
      return
    }

    // Demo form: nothing is sent anywhere
    setSentName(values.name.trim().split(' ')[0])
    setValues(emptyValues)
    setTouched({})
    setSubmitted(false)
  }

  return (
    <div className="container">
      <header className={styles.header}>
        <h1>Contact</h1>
        <p>This is a practice form. Your message is not sent or saved anywhere.</p>
      </header>

      <div className={styles.layout}>
        <div>
          {sentName && (
            <div className={styles.sent} role="status">
              <h2>Thanks, {sentName}!</h2>
              <p>This is a demo form, so your message was not sent. The form works though.</p>
              <button type="button" onClick={() => setSentName(null)}>
                Write another message
              </button>
            </div>
          )}

          {!sentName && (
            <form onSubmit={handleSubmit} noValidate className={styles.form}>
              <ErrorSummary ref={summaryRef} errors={submitted ? errorList : []} />
              <FormField {...fieldProps('name')} label="Name" autoComplete="name" />
              <FormField {...fieldProps('email')} label="Email" type="email" autoComplete="email" />
              <FormField {...fieldProps('message')} label="Message" multiline />
              <button type="submit" className={styles.submit}>
                Send message
              </button>
            </form>
          )}
        </div>

        <aside className={styles.side}>
          <h2>Find me online</h2>
          <p>
            I am Mazharul, a junior front-end developer from Bangladesh. You can see this project and my
            other work on GitHub.
          </p>
          <a href="https://github.com/mazharultnt" target="_blank" rel="noreferrer">
            github.com/mazharultnt
          </a>
        </aside>
      </div>
    </div>
  )
}

export default Contact
