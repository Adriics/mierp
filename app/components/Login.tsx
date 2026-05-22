"use client"
import { setCookie } from "nookies"

import {
  Button,
  FormControl,
  IconButton,
  InputAdornment,
  InputLabel,
  OutlinedInput,
  TextField,
} from "@mui/material"

import Visibility from "@mui/icons-material/Visibility"
import VisibilityOff from "@mui/icons-material/VisibilityOff"
import { useState } from "react"

export function Login() {
  const [showPassword, setShowPassword] = useState(false)

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleClickShowPassword = () => setShowPassword((show) => !show)

  const handleMouseDownPassword = (
    event: React.MouseEvent<HTMLButtonElement>,
  ) => {
    event.preventDefault()
  }

  const handleMouseUpPassword = (
    event: React.MouseEvent<HTMLButtonElement>,
  ) => {
    event.preventDefault()
  }

  const handleLogin = async (e: React.MouseEvent<HTMLButtonElement>) => {
    const response = await fetch(`http://localhost:5004/v1/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    })

    if (response.ok) {
      const data = await response.json()

      setCookie(null, "token", data.token, {
        maxAge: 24 * 60 * 60,
        path: "/",
      })
      window.location.href = "/dashboard"
    } else {
      alert("Email o contraseña incorrectos")
    }
  }

  return (
    <>
      <section className="w-full">
        <h1 className="bg-(--primary)">NexusERP</h1>
        <div className="flex flex-col items-center w-100 border border-(--border) mx-auto my-40 rounded-lg shadow-lg p-8">
          <h2 className="text-2xl text-center text-(--primary)">
            Inicia sesión
          </h2>

          <TextField
            onChange={(e) => setEmail(e.target.value)}
            label="Tu email"
            id="outlined-start-adornment"
            sx={{ m: 1, width: "25ch" }}
          />

          <FormControl sx={{ m: 1, width: "25ch" }} variant="outlined">
            <InputLabel htmlFor="outlined-adornment-password">
              Tu password
            </InputLabel>
            <OutlinedInput
              onChange={(e) => setPassword(e.target.value)}
              id="outlined-adornment-password"
              type={showPassword ? "text" : "password"}
              endAdornment={
                <InputAdornment position="end">
                  <IconButton
                    aria-label={
                      showPassword
                        ? "hide the password"
                        : "display the password"
                    }
                    onClick={handleClickShowPassword}
                    onMouseDown={handleMouseDownPassword}
                    onMouseUp={handleMouseUpPassword}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              }
              label="Password"
            />
          </FormControl>
          <Button
            variant="contained"
            className="bg-(--primary)"
            onClick={handleLogin}
          >
            Iniciar sesión
          </Button>

          <a href="#">¿Olvidaste tu contraseña?</a>

          <span>¿No tienes cuenta?</span>

          <Button variant="text">Regístrate</Button>
        </div>
      </section>
    </>
  )
}
