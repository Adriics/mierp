"use client"

import { use } from "react"
import { useInvoice } from "@/app/hooks/useInvoice"
import { useRouter } from "next/navigation"
import InvoiceTopBar from "@/app/components/dashboard/invoices/InvoiceTopBar"
import InvoiceOverviewCard from "@/app/components/dashboard/invoices/InvoiceOverviewCard"

export default function InvoiceDashboardPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const router = useRouter()
  const { id } = use(params)

  const { invoice } = useInvoice(id)

  return (
    <section className="w-full bg-(--background)">
      <div className="w-full px-6 sm:px-10 py-8 flex flex-col items-center">
        <InvoiceTopBar
          createdAt={invoice?.createdAt}
          status={invoice?.status}
          onBack={() => router.back()}
        />

        <InvoiceOverviewCard invoice={invoice} />
      </div>
    </section>
  )
}
