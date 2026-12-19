import type { Order } from '../types/order'
import { readStorage, writeStorage } from './storage'

const ORDER_KEY = 'nilo-last-order'

export function createOrderNumber(): string {
  const random = Math.random().toString(36).slice(2, 8).toUpperCase().padEnd(6, '0')
  return `NILO-${random}`
}

export function saveOrder(order: Order): void {
  writeStorage(ORDER_KEY, order)
}

// Returns null when there is no order or the saved data looks broken
export function loadOrder(): Order | null {
  const raw = readStorage(ORDER_KEY) as Partial<Order> | null
  if (!raw || typeof raw !== 'object') return null
  if (typeof raw.number !== 'string' || typeof raw.total !== 'number') return null
  if (!Array.isArray(raw.lines) || typeof raw.placedAt !== 'string') return null
  return raw as Order
}
