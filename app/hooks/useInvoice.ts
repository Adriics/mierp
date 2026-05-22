import { useEffect, useState } from "react"
import { parseCookies } from "nookies"
import { Invoice } from "@/app/types/Invoice"

export const useInvoice = (id: string) => {
    const [invoice, setInvoice] = useState<Invoice | null>(null)

    useEffect(() => {
        const token = parseCookies().token
        fetch(`http://localhost:5004/v1/invoices/${id}`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })
            .then((res) => res.json())
            .then((data) => setInvoice(data))
    }, [id])

    return { invoice }
}