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
import { Invoice } from "@/app/types/Invoice"

export default function InvoicesDashboardPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([])

  useEffect(() => {
    const token = parseCookies().token
    fetch("http://localhost:5004/v1/invoices", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => setInvoices(data))
  }, [])

  const handleClickDownload = async (id: string) => {
    const token = parseCookies().token
    const response = await fetch(
      `http://localhost:5004/v1/invoices/${id}/pdf`,
      {
        headers: { Authorization: `Bearer ${token}` },
      },
    )

    const pdfBlob = await response.blob()
    const pdfUrl = window.URL.createObjectURL(pdfBlob)
    const a = document.createElement("a")
    a.href = pdfUrl
    a.download = `invoice-${id}.pdf`
    a.click()
    a.click()
    setTimeout(() => window.URL.revokeObjectURL(pdfUrl), 1000)
  }

  return (
    <>
      <section>
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell>Facturas </TableCell>
                <TableCell align="right">
                  <Button>+ Nueva Factura</Button>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Nombre</TableCell>
                <TableCell align="center">Lead</TableCell>
                <TableCell align="center">Trabajador</TableCell>
                <TableCell align="center">Importe</TableCell>
                <TableCell align="center">Estado</TableCell>
                <TableCell align="center">Fecha</TableCell>
                <TableCell align="center">PDF</TableCell>
                <TableCell align="center">Acción</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {invoices.map((inv) => (
                <TableRow
                  key={inv.stripePaymentLink}
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell component="th" scope="inv">
                    {inv.userName}
                  </TableCell>
                  <TableCell align="center">{inv.leadName}</TableCell>
                  <TableCell align="center">{inv.userName}</TableCell>
                  <TableCell align="center">{inv.amount}</TableCell>
                  <TableCell align="center">{inv.status}</TableCell>
                  <TableCell align="center">{inv.createdAt}</TableCell>
                  <TableCell align="center">
                    <Button onClick={() => handleClickDownload(inv.id)}>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="icon icon-tabler icons-tabler-filled icon-tabler-download"
                      >
                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                        <path d="M20 16a1 1 0 0 1 1 1v2a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-2a1 1 0 0 1 2 0v2a1 1 0 0 0 1 1h12a1 1 0 0 0 1 -1v-2a1 1 0 0 1 1 -1m-8 -13a1 1 0 0 1 1 1v9.585l3.293 -3.292a1 1 0 0 1 1.414 1.414l-5 5a1 1 0 0 1 -.09 .08l.09 -.08a1 1 0 0 1 -.674 .292l-.033 .001h-.032l-.054 -.004l.086 .004a1 1 0 0 1 -.617 -.213a1 1 0 0 1 -.09 -.08l-5 -5a1 1 0 0 1 1.414 -1.414l3.293 3.292v-9.585a1 1 0 0 1 1 -1" />
                      </svg>
                    </Button>
                  </TableCell>
                  <TableCell align="right">
                    <Link href={`/dashboard/invoices/${inv.id}`}>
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
