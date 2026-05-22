"use client"

import { Product } from "@/app/types/Product"
import {
  Link,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material"
import Button from "@mui/material/Button"
import { parseCookies } from "nookies"
import { useEffect, useState } from "react"

export default function ProductsDashboardPage() {
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    const token = parseCookies().token
    fetch("http://localhost:5004/v1/products", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => setProducts(data))
  }, [])

  return (
    <>
      <section className="w-full bg-(--background)">
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell>Productos</TableCell>
                <TableCell align="right">
                  <Link href="/create/products">Nuevo Producto</Link>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Nombre</TableCell>
                <TableCell align="right">Descripción</TableCell>
                <TableCell align="right">Precio</TableCell>
                <TableCell align="right">Stock</TableCell>
                <TableCell align="right">Categoría</TableCell>
                <TableCell align="right">Acción</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {products.map((row) => (
                <TableRow
                  key={row.name}
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell component="th" scope="row">
                    {row.name}
                  </TableCell>
                  <TableCell align="right">{row.description}</TableCell>
                  <TableCell align="right">{row.price}€</TableCell>
                  <TableCell align="right">{row.stock}</TableCell>
                  <TableCell align="right">{row.category}</TableCell>
                  <TableCell align="right">
                    <Link href={`/dashboard/products/${row.id}`}>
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
