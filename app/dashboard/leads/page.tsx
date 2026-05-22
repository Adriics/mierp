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
import { Lead } from "@/app/types/Lead"
import Link from "next/link"

export default function LeadsDashboardPage() {
  const [leads, setLeads] = useState<Lead[]>([])

  useEffect(() => {
    const token = parseCookies().token
    fetch("http://localhost:5004/v1/leads", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => setLeads(data))
  }, [])

  return (
    <>
      <section>
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell>Leads</TableCell>
                <TableCell align="right">
                  <Link href="/create/leads">Nuevo Lead</Link>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Nombre</TableCell>
                <TableCell align="right">Email</TableCell>
                <TableCell align="right">Telefono</TableCell>
                <TableCell align="right">Estado</TableCell>
                <TableCell align="right">Acción</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {leads.map((row) => (
                <TableRow
                  key={row.name}
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell component="th" scope="row">
                    {row.name}
                  </TableCell>
                  <TableCell align="right">{row.email}</TableCell>
                  <TableCell align="right">{row.phone}</TableCell>
                  <TableCell align="right">{row.status}</TableCell>
                  <TableCell align="right">
                    <Link href={`/dashboard/leads/${row.id}`}>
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
