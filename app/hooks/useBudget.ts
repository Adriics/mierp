import { useEffect, useState } from "react"
import { parseCookies } from "nookies"
import { Budget } from "@/app/types/Budget"

export const useBudget = (id: string) => {
  const [budget, setBudget] = useState<Budget | null>(null)

  useEffect(() => {
    const token = parseCookies().token
    if (id) {
      fetch(`http://localhost:5004/v1/budgets/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
        .then(async (res) => {
          console.log(res.status)

          const text = await res.text()
          console.log(text)

          return text ? JSON.parse(text) : null
        })
        .then((data) => {
          console.log(data)
          setBudget(data)
        })
    }
  }, [id])

  return { budget }
}
