"use client"

import Table from "@mui/material/Table"
import TableBody from "@mui/material/TableBody"
import TableCell from "@mui/material/TableCell"
import TableContainer from "@mui/material/TableContainer"
import TableHead from "@mui/material/TableHead"
import TableRow from "@mui/material/TableRow"
import Paper from "@mui/material/Paper"
import Button from "@mui/material/Button"
import { useState, useEffect } from "react"
import { parseCookies } from "nookies"
import Link from "next/link"
import { Budget } from "@/app/types/Budget"

export default function BudgetsDashboardPage() {
  const [budgets, setBudgets] = useState<Budget[]>([])

  useEffect(() => {
    const token = parseCookies().token
    fetch("http://localhost:5004/v1/budgets", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => setBudgets(data))
  }, [])

  return (
    <>
      <section>
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell>Presupuestos</TableCell>
              </TableRow>
              <TableRow>
                <TableCell align="center">Lead</TableCell>
                <TableCell align="center">Usuario</TableCell>
                <TableCell align="center">Total</TableCell>
                <TableCell align="center">Subtotal</TableCell>
                <TableCell>Tax</TableCell>
                <TableCell>Estado</TableCell>
                <TableCell>Acción</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {budgets.map((row) => (
                <TableRow
                  key={row.id}
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell align="center">{row.leadName}</TableCell>
                  <TableCell align="center">{row.userName}</TableCell>
                  <TableCell align="center">{row.total}</TableCell>
                  <TableCell align="center">{row.subtotal}</TableCell>
                  <TableCell>{row.tax}</TableCell>
                  <TableCell>{row.status}</TableCell>
                  <TableCell>
                    <Link href={`/dashboard/budgets/${row.id}`}>
                      <Button variant="outlined" size="small">
                        Ver
                      </Button>
                    </Link>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </section>
    </>
  )
}
