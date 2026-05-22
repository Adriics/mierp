"use client"

import { useState } from "react"
import { parseCookies } from "nookies"
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from "@mui/material/Button";
import { useRouter } from "next/navigation"

export default function CreateProductForm() {

  const router = useRouter()

  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [price, setPrice] = useState("")
  const [stock, setStock] = useState("")
  const [category, setCategory] = useState("")

  const handleCreateProduct = async () => {
    const id = crypto.randomUUID()
    const token = parseCookies().token
    await fetch(`http://localhost:5004/v1/products/${id}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: token,
      },
      body: JSON.stringify({
        name,
        description,
        price,
        stock,
        category,
      }),
    },
    )
    router.push(`/dashboard/products/${id}`)
  }

  return (
    <section className="w-full h-full flex items-center mx-auto justify-center">
      <Box
        component="form"
        sx={{ '& > :not(style)': { m: 1, width: '25ch' } }}
        className='flex flex-col'
        noValidate
        autoComplete="off"
      >
        <TextField onChange={(e) => setName(e.target.value)} id="productName" label="Nombre del producto" variant="outlined" />
        <TextField onChange={(e) => setDescription(e.target.value)} id="productDescription" label="Descripción del producto" variant="filled" />
        <TextField onChange={(e) => setPrice(e.target.value)} type='number' id="productPrice" label="Precio del producto" variant="standard" />
        <TextField onChange={(e) => setStock(e.target.value)} type='number' id="productStock" label="Stock del producto" variant="standard" />
        <TextField onChange={(e) => setCategory(e.target.value)} id="productCategory" label="Categoria del producto" variant="standard" />

        <Button onClick={handleCreateProduct}>
          Crear Producto
        </Button>
      </Box>
    </section>
  )
}