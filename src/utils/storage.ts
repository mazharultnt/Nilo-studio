// localStorage can be blocked (private mode) or hold broken data, so every call is wrapped.
export function readStorage(key: string): unknown {
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function writeStorage(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // storage is full or blocked: the app still works, it just will not remember
  }
}
