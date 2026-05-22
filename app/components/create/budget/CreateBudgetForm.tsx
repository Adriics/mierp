"use client"

import { useEffect, useState } from "react"
import { parseCookies } from "nookies"
import Box from "@mui/material/Box"
import TextField from "@mui/material/TextField"
import Button from "@mui/material/Button"
import { useRouter } from "next/navigation"
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material"

import { Product } from "@/app/types/Product"

interface Props {
  leadId: string
}

interface BudgetItemInput {
  productId: string
  quantity: number
}

export default function CreateBudgetForm({
  leadId,
}: Props) {
  const router = useRouter()

  const [products, setProducts] = useState<Product[]>([])

  const [items, setItems] = useState<BudgetItemInput[]>([
    {
      productId: "",
      quantity: 1,
    },
  ])

  useEffect(() => {
    const fetchProducts = async () => {
      const token = parseCookies().token

      const data = await fetch("http://localhost:5004/v1/products", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }).then((res) => res.json())

      setProducts(data)
    }

    fetchProducts()
  }, [])

  const updateProduct = (
    index: number,
    productId: string,
  ) => {
    const updatedItems = [...items]

    updatedItems[index].productId = productId

    setItems(updatedItems)
  }

  const updateQuantity = (
    index: number,
    quantity: number,
  ) => {
    const updatedItems = [...items]

    updatedItems[index].quantity = quantity

    setItems(updatedItems)
  }

  const handleAddItem = () => {
    setItems([
      ...items,
      {
        productId: "",
        quantity: 1,
      },
    ])
  }

  const handleRemoveItem = (index: number) => {
    const updatedItems = items.filter((_, i) => i !== index)

    setItems(updatedItems)
  }

  const handleClickCreateBudget = async () => {
    const id = crypto.randomUUID()
    const token = parseCookies().token

    const cleanItems = items.filter(
      (i) => i.productId && i.quantity > 0
    )

    const response = await fetch(
      `http://localhost:5004/v1/budgets`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          leadId,
          items: cleanItems,
        }),
      }
    )

    const text = await response.text()
    console.log("STATUS:", response.status)
    console.log("BODY:", text)

    if (!response.ok) {
      alert("Error creando presupuesto")
      return
    }

    alert("EXITO")
    router.push("/dashboard/budgets")
  }

  return (
    <section className="w-full h-full flex items-center justify-center">
      <Box
        className="flex flex-col gap-6 w-full max-w-md"
      >
        {items.map((item, index) => (
          <div
            key={index}
            className="flex flex-col gap-3 border rounded-lg p-4"
          >
            <FormControl fullWidth>
              <InputLabel>
                Producto
              </InputLabel>

              <Select
                value={item.productId}
                label="Producto"
                onChange={(e) =>
                  updateProduct(
                    index,
                    e.target.value,
                  )
                }
              >
                {products.map((product) => (
                  <MenuItem
                    key={product.id}
                    value={product.id}
                  >
                    {product.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <TextField
              type="number"
              label="Cantidad"
              value={item.quantity}
              onChange={(e) =>
                updateQuantity(
                  index,
                  Number(e.target.value),
                )
              }
            />

            {items.length > 1 && (
              <Button
                color="error"
                onClick={() =>
                  handleRemoveItem(index)
                }
              >
                Eliminar producto
              </Button>
            )}
          </div>
        ))}

        <Button
          variant="outlined"
          onClick={handleAddItem}
        >
          Añadir producto
        </Button>

        <Button
          variant="contained"
          onClick={handleClickCreateBudget}
        >
          Crear presupuesto
        </Button>
      </Box>
    </section>
  )
}