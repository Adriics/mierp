"use client"

import { useState } from "react"
import { parseCookies } from "nookies"
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from "@mui/material/Button";
import { useRouter } from "next/navigation"

export default function CreateUserForm() {

  const router = useRouter()

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [phone, setPhone] = useState("")

  const handleCreateUser = async () => {
    const id = crypto.randomUUID()
    const token = parseCookies().token
    const res = await fetch(`http://localhost:5004/v1/users`, {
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
    },
    )
    const data = await res.json()
    router.push(`/dashboard/users/${data.id}`)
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
        <TextField onChange={(e) => setName(e.target.value)} id="userName" label="Nombre del trabajador" variant="outlined" />
        <TextField onChange={(e) => setEmail(e.target.value)} id="userEmail" label="Email del trabajador" variant="filled" />
        <TextField onChange={(e) => setPassword(e.target.value)} type='password' id="userPassword" label="Contraseña" variant="standard" />
        <TextField onChange={(e) => setPhone(e.target.value)} type='number' id="userPhone" label="Teléfono del trabajador" variant="standard" />

        <Button onClick={handleCreateUser}>
          Crear usuario
        </Button>
      </Box>
    </section>
  )
}