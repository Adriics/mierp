"use client"

import Button from "@mui/material/Button"
import { use } from "react"
import { useBudget } from "@/app/hooks/useBudget"
import { useRouter } from "next/navigation"
import { parseCookies } from "nookies"
import Chip from "@mui/material/Chip"

export default function BudgetDashboardPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const router = useRouter()

  const { id } = use(params)

  const { budget } = useBudget(id)

  const formatMoney = (value?: number) => {
    if (typeof value !== "number" || Number.isNaN(value)) return "—"
    return value.toLocaleString("es-ES", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  }

  const statusLabel = (status?: string) => {
    switch (status) {
      case "pending":
        return "Pendiente"
      case "accepted":
        return "Aceptado"
      case "rejected":
        return "Rechazado"
      default:
        return status ?? "—"
    }
  }

  const statusColor = (status?: string) => {
    switch (status) {
      case "accepted":
        return "success" as const
      case "rejected":
        return "error" as const
      case "pending":
        return "warning" as const
      default:
        return "default" as const
    }
  }

  const handleClickBack = () => {
    router.back()
  }

  const handleAccept = async () => {
    const token = parseCookies().token
    const response = await fetch(
      `http://localhost:5004/v1/budgets/${id}/status`,
      {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: "accepted" }),
      },
    )

    if (response.ok) alert("EXITO")
    router.push("/dashboard/budgets")
  }

  const handleReject = async () => {
    const token = parseCookies().token
    const response = await fetch(
      `http://localhost:5004/v1/budgets/${id}/status`,
      {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: "rejected" }),
      },
    )
    if (response.ok) alert("EXITO")
    router.push("/dashboard/budgets")
  }

  return (
    <>
      <section className="w-full bg-(--background)">
        <div className="w-full px-6 sm:px-10 py-8 flex flex-col items-center">
          <div className="w-full max-w-5xl flex items-center justify-between gap-4">
            <Button variant="text" onClick={handleClickBack}>
              Volver
            </Button>

            <div className="flex items-center gap-3">
              <Chip
                size="small"
                label={statusLabel(budget?.status)}
                color={statusColor(budget?.status)}
                variant="outlined"
              />
              <p className="text-sm text-(--text-secondary)">
                {budget?.createdAt
                  ? new Date(budget.createdAt).toLocaleString()
                  : "—"}
              </p>
            </div>
          </div>

          <div className="w-full max-w-5xl mt-4 border border-(--border) rounded-2xl bg-white shadow-sm overflow-hidden">
            <header className="p-6 sm:p-8 border-b border-(--border)">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6">
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-wide text-(--text-secondary)">
                    Presupuesto
                  </p>
                  <h1 className="mt-1 text-xl sm:text-2xl font-semibold text-(--foreground) break-all">
                    {budget?.id ?? "—"}
                  </h1>

                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center justify-between gap-3 sm:block">
                      <p className="text-(--text-secondary)">Lead</p>
                      <p className="font-medium text-(--foreground) truncate">
                        {budget?.leadName ?? "—"}
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-3 sm:block">
                      <p className="text-(--text-secondary)">Comercial</p>
                      <p className="font-medium text-(--foreground) truncate">
                        {budget?.userName ?? "—"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="shrink-0 sm:text-right">
                  <p className="text-xs uppercase tracking-wide text-(--text-secondary)">
                    Total
                  </p>
                  <p className="mt-1 text-3xl font-semibold text-(--foreground)">
                    {formatMoney(budget?.total)}€
                  </p>
                  <p className="mt-1 text-sm text-(--text-secondary)">
                    {budget?.items?.length
                      ? `${budget.items.length} producto(s)`
                      : "Sin productos"}
                  </p>
                </div>
              </div>
            </header>

            <section className="p-6 sm:p-8">
              <h2 className="text-sm font-semibold text-(--foreground)">
                Productos
              </h2>

              {budget?.items?.length ? (
                <div className="mt-4 divide-y divide-(--border) border border-(--border) rounded-xl overflow-hidden bg-(--background)">
                  {budget.items.map((item, index) => {
                    const subtotal = item.quantity * item.unitPrice
                    return (
                      <div key={index} className="p-4 bg-white">
                        <div className="flex items-start justify-between gap-4">
                          <div className="min-w-0">
                            <p className="font-medium text-(--foreground) truncate">
                              {item.productName}
                            </p>
                            <p className="mt-0.5 text-xs text-(--text-secondary) truncate">
                              ID: {item.productId}
                            </p>
                          </div>

                          <div className="shrink-0 text-right">
                            <p className="text-sm font-semibold text-(--foreground)">
                              {formatMoney(subtotal)}€
                            </p>
                            <p className="text-xs text-(--text-secondary)">
                              {item.quantity} × {formatMoney(item.unitPrice)}€
                            </p>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              ) : (
                <p className="mt-3 text-sm text-(--text-secondary)">
                  Este presupuesto no tiene productos.
                </p>
              )}
            </section>

            {budget?.status === "pending" && (
              <div className="p-6 sm:p-8 border-t border-(--border) bg-(--background) flex flex-col sm:flex-row gap-3 sm:justify-end">
                <Button variant="outlined" color="error" onClick={handleReject}>
                  Rechazar
                </Button>
                <Button
                  variant="contained"
                  color="success"
                  onClick={handleAccept}
                >
                  Aceptar
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
