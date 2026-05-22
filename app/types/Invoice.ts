export type Invoice = {
  id: string
  budgetId: string
  leadName: string
  userName: string
  amount: number
  status: string
  stripePaymentLink: string
  stripeSessionId: string
  createdAt: string
  updatedAt: Date
}
