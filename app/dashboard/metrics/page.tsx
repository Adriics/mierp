"use client"

import { parseCookies } from "nookies"
import { useState, useEffect } from "react"
import Button from "@mui/material/Button"
import Table from "@mui/material/Table"
import TableBody from "@mui/material/TableBody"
import TableCell from "@mui/material/TableCell"
import TableContainer from "@mui/material/TableContainer"
import TableHead from "@mui/material/TableHead"
import TableRow from "@mui/material/TableRow"
import Paper from "@mui/material/Paper"

type Filter = "all" | "week" | "month" | "year"

type Metrics = {
  revenueByTime: number
  revenueByProduct: Array<{ productId: string; revenue: number }>
  revenueByUser: Array<{ userId: string; revenue: number }>
}

export default function MetricsDashboardPage() {
  const [metrics, setMetrics] = useState<Metrics | null>(null)
  const [filter, setFilter] = useState<Filter>("all")

  useEffect(() => {
    const token = parseCookies().token
    fetch(`http://localhost:5004/v1/metrics?filter=${filter}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setMetrics(data))
  }, [filter])

  return (
    <>
      <section className="p-6 bg-(--background)">
        <h1 className="text-2xl font-semibold text-(--foreground) mb-6">
          Métricas
        </h1>

        <div className="flex gap-2 mb-6">
          {(["all", "week", "month", "year"] as Filter[]).map((f) => (
            <Button
              key={f}
              variant={filter === f ? "contained" : "outlined"}
              onClick={() => setFilter(f)}
              size="small"
            >
              {f === "all"
                ? "Siempre"
                : f === "week"
                  ? "1 Semana"
                  : f === "month"
                    ? "1 Mes"
                    : "1 Año"}
            </Button>
          ))}
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 mb-6 w-fit">
          <span className="text-(--text-secondary) text-sm">Revenue Total</span>
          <p className="text-3xl font-bold text-(--primary)">
            {metrics?.revenueByTime}€
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-semibold mb-4">Revenue por Producto</h2>
            <TableContainer component={Paper} elevation={0}>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Producto ID</TableCell>
                    <TableCell align="right">Revenue</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {metrics?.revenueByProduct.map((item) => (
                    <TableRow key={item.productId}>
                      <TableCell>{item.productId}</TableCell>
                      <TableCell align="right">{item.revenue}€</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-semibold mb-4">Revenue por Usuario</h2>
            <TableContainer component={Paper} elevation={0}>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Usuario ID</TableCell>
                    <TableCell align="right">Revenue</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {metrics?.revenueByUser.map((item) => (
                    <TableRow key={item.userId}>
                      <TableCell>{item.userId}</TableCell>
                      <TableCell align="right">{item.revenue}€</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </div>
        </div>
      </section>
    </>
  )
}
