import { useEffect } from 'react'

// Pass an empty string for the home page to get the default title.
export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = title ? `${title} | Nilo Studio (Demo)` : 'Nilo Studio (Demo Store)'
  }, [title])
}
