"use client"

import Link from "next/link"

import { Invoice } from "@/app/types/Invoice"

import { formatMoney, invoiceStatusLabel } from "./invoiceViewUtils"

type Props = {
  invoice: Invoice | null
}

export default function InvoiceOverviewCard({ invoice }: Props) {
  return (
    <div className="w-full max-w-5xl mt-4 border border-(--border) rounded-2xl bg-white shadow-sm overflow-hidden">
      <header className="p-6 sm:p-8 border-b border-(--border)">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6">
          <div className="min-w-0">
            <p className="text-xs uppercase tracking-wide text-(--text-secondary)">Factura</p>
            <h1 className="mt-1 text-xl sm:text-2xl font-semibold text-(--foreground) break-all">
              {invoice?.id ?? "—"}
            </h1>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div className="flex items-center justify-between gap-3 sm:block">
                <p className="text-(--text-secondary)">Lead</p>
                <p className="font-medium text-(--foreground) truncate">{invoice?.leadName ?? "—"}</p>
              </div>
              <div className="flex items-center justify-between gap-3 sm:block">
                <p className="text-(--text-secondary)">Trabajador</p>
                <p className="font-medium text-(--foreground) truncate">{invoice?.userName ?? "—"}</p>
              </div>
            </div>
          </div>

          <div className="shrink-0 sm:text-right">
            <p className="text-xs uppercase tracking-wide text-(--text-secondary)">Importe</p>
            <p className="mt-1 text-3xl font-semibold text-(--foreground)">
              {formatMoney(invoice?.amount)}€
            </p>
            {invoice?.budgetId ? (
              <p className="mt-1 text-sm text-(--text-secondary)">
                Presupuesto:{" "}
                <Link className="text-(--primary) hover:underline" href={`/dashboard/budgets/${invoice.budgetId}`}>
                  {invoice.budgetId}
                </Link>
              </p>
            ) : (
              <p className="mt-1 text-sm text-(--text-secondary)">Presupuesto: —</p>
            )}
          </div>
        </div>
      </header>

      <section className="p-6 sm:p-8">
        <h2 className="text-sm font-semibold text-(--foreground)">Detalles</h2>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="border border-(--border) rounded-xl p-4 bg-(--background)">
            <p className="text-(--text-secondary)">Estado</p>
            <p className="mt-1 font-medium text-(--foreground)">{invoiceStatusLabel(invoice?.status)}</p>
          </div>

          <div className="border border-(--border) rounded-xl p-4 bg-(--background)">
            <p className="text-(--text-secondary)">Stripe Session</p>
            <p className="mt-1 font-medium text-(--foreground) break-all">
              {invoice?.stripeSessionId ?? "—"}
            </p>
          </div>

          <div className="border border-(--border) rounded-xl p-4 bg-(--background) sm:col-span-2">
            <p className="text-(--text-secondary)">Link de pago</p>
            {invoice?.stripePaymentLink ? (
              <a
                className="mt-1 inline-block font-medium text-(--primary) hover:underline break-all"
                href={invoice.stripePaymentLink}
                target="_blank"
                rel="noreferrer"
              >
                {invoice.stripePaymentLink}
              </a>
            ) : (
              <p className="mt-1 font-medium text-(--foreground)">—</p>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

