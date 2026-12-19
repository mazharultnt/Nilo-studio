import { useCallback, useEffect, useState } from 'react'
import { fetchProducts } from '../data/api'
import type { Product } from '../types/product'

type Status = 'loading' | 'error' | 'success'

interface State {
  status: Status
  products: Product[]
  message: string
}

// Loads products from the fake API.
// Open /shop?demo=error to see the error state. The retry button then succeeds.
export function useProducts(simulateError: boolean) {
  const [state, setState] = useState<State>({ status: 'loading', products: [], message: '' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let cancelled = false

    fetchProducts(simulateError && attempt === 0)
      .then((data) => {
        if (!cancelled) setState({ status: 'success', products: data, message: '' })
      })
      .catch((error: Error) => {
        if (!cancelled) setState({ status: 'error', products: [], message: error.message })
      })

    return () => {
      cancelled = true
    }
  }, [attempt, simulateError])

  const reload = useCallback(() => {
    setState({ status: 'loading', products: [], message: '' })
    setAttempt((value) => value + 1)
  }, [])

  return { ...state, reload }
}
