import { useEffect, useState } from 'react'
import { readStorage, writeStorage } from '../utils/storage'

// Like useState, but the value is saved in localStorage and shared between browser tabs.
// `clean` turns whatever is in storage into a safe value (or the fallback).
export function usePersistentState<T>(key: string, clean: (raw: unknown) => T) {
  const [value, setValue] = useState<T>(() => clean(readStorage(key)))

  useEffect(() => {
    writeStorage(key, value)
  }, [key, value])

  // Another tab changed the data: copy it here too
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== key) return
      try {
        setValue(clean(event.newValue ? JSON.parse(event.newValue) : null))
      } catch {
        setValue(clean(null))
      }
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [key, clean])

  return [value, setValue] as const
}
