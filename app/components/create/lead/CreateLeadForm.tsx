"use client"

import { useState } from "react"
import { parseCookies } from "nookies"
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from "@mui/material/Button";
import { useRouter } from "next/navigation"

export default function CreateLeadForm() {

  const router = useRouter()

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [phone, setPhone] = useState("")

  const [error, setError] = useState("")

  const handleCreateLead = async () => {
    try {
      setError("")

      const token = parseCookies().token

      const res = await fetch("http://localhost:5004/v1/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name,
          email,
          password,
          phone,
        }),
      })

      const text = await res.text()
      const data = text ? JSON.parse(text) : null

      if (!res.ok) {
        if (res.status === 403) {
          setError("⛔ No tienes permisos para crear leads (rol insuficiente)")
          return
        }

        if (res.status === 401) {
          setError("🔒 Sesión inválida o expirada. Vuelve a iniciar sesión")
          return
        }

        if (res.status === 400) {
          setError(data?.message || "❌ Datos incorrectos")
          return
        }

        setError(data?.message || `❌ Error inesperado (${res.status})`)
        return
      }

      router.push(`/dashboard/leads/${data.id}`)
    } catch (e) {
      setError("🌐 No se pudo conectar con el servidor")
    }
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
        <TextField onChange={(e) => setName(e.target.value)} id="leadName" label="Nombre del lead" variant="outlined" />
        <TextField onChange={(e) => setEmail(e.target.value)} id="leadEmail" label="Email del lead" variant="filled" />
        <TextField onChange={(e) => setPassword(e.target.value)} type='password' id="leadPassword" label="Contraseña" variant="standard" />
        <TextField onChange={(e) => setPhone(e.target.value)} type='number' id="leadPhone" label="Teléfono del lead" variant="standard" />

        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded">
            {error}
          </div>
        )}

        <Button onClick={handleCreateLead}>
          Crear Lead
        </Button>
      </Box>
    </section>
  )
}