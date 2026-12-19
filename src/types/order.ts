export interface OrderLine {
  id: string
  name: string
  price: number
  quantity: number
}

// Only demo information is kept, and only in this browser.
export interface Order {
  number: string
  placedAt: string
  customerName: string
  city: string
  payment: 'cod' | 'bank'
  lines: OrderLine[]
  total: number
}
