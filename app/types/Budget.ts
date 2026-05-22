export type Budget = {
  id: string
  leadName: string
  userName: string
  subtotal: number
  tax: number
  total: number
  status: string
  createdAt: string
  items: Array<{
    productId: string
    productName: string
    quantity: number
    unitPrice: number
  }>
}