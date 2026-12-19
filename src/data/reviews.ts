// DEMO DATA: these reviews are invented for this practice project. They are not from real customers.
export interface Review {
  id: string
  name: string
  text: string
  product: string
}

export const reviews: Review[] = [
  {
    id: 'r1',
    name: 'Sample Customer A',
    product: 'Navy Glaze Mug',
    text: 'Sample review: the mug feels solid and the navy color looks great on a shelf.',
  },
  {
    id: 'r2',
    name: 'Sample Customer B',
    product: 'Bud Vase Set of 3',
    text: 'Sample review: three small vases that make a plain table look finished.',
  },
  {
    id: 'r3',
    name: 'Sample Customer C',
    product: 'Navy Teapot',
    text: 'Sample review: pours cleanly and the handle is easy to hold.',
  },
]
