export type FormErrors<Field extends string> = Partial<Record<Field, string>>

export function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

// Allows digits, spaces, dashes, brackets and a leading +, with 7 to 15 digits in total
export function isPhone(value: string): boolean {
  if (!/^\+?[\d\s\-()]+$/.test(value.trim())) return false
  const digits = value.replace(/\D/g, '')
  return digits.length >= 7 && digits.length <= 15
}

export function isFilled(value: string, minLength = 1): boolean {
  return value.trim().length >= minLength
}
