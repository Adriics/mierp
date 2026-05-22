"use client"
import { useState, useEffect } from "react"
import { parseCookies } from "nookies"
import { RevenueCard } from "../components/dashboard/RevenueCard"

export default function DashboardPage() {
  const [totalRevenue, setTotalRevenue] = useState(0)
  const [weeklyRevenue, setWeeklyRevenue] = useState(0)
  const [monthlyRevenue, setMonthlyRevenue] = useState(0)
  const [yearRevenue, setYearRevenue] = useState(0)

  const fetchRevenue = async (filter: string) => {
    const token = parseCookies().token
    const res = await fetch(
      `http://localhost:5004/v1/metrics?filter=${filter}`,
      {
        headers: { Authorization: `Bearer ${token}` },
      },
    )
    const data = await res.json()
    return data.revenueByTime
  }

  useEffect(() => {
    fetchRevenue("all").then(setTotalRevenue)
    fetchRevenue("week").then(setWeeklyRevenue)
    fetchRevenue("month").then(setMonthlyRevenue)
    fetchRevenue("year").then(setYearRevenue)
  }, [])

  return (
    <>
      <section className="w-full p-6">
        <h2 className="text-xl font-semibold text-(--foreground) mb-6">
          Revenue
        </h2>

        <div className="grid grid-cols-4 gap-4">
          <RevenueCard title="Total" revenue={totalRevenue} />
          <RevenueCard title="1 semana" revenue={weeklyRevenue} />
          <RevenueCard title="1 mes" revenue={monthlyRevenue} />
          <RevenueCard title="1 año" revenue={yearRevenue} />
        </div>
      </section>
    </>
  )
}
