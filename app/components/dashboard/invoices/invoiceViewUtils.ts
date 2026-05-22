export const formatMoney = (value?: number) => {
  if (typeof value !== "number" || Number.isNaN(value)) return "—"
  return value.toLocaleString("es-ES", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

export const invoiceStatusLabel = (status?: string) => {
  switch (status) {
    case "pending":
      return "Pendiente"
    case "paid":
      return "Pagada"
    case "cancelled":
      return "Cancelada"
    case "failed":
      return "Fallida"
    default:
      return status ?? "—"
  }
}

export const invoiceStatusColor = (status?: string) => {
  switch (status) {
    case "paid":
      return "success" as const
    case "failed":
    case "cancelled":
      return "error" as const
    case "pending":
      return "warning" as const
    default:
      return "default" as const
  }
}
