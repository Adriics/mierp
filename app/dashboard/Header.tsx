import { destroyCookie, parseCookies } from "nookies"
import { useEffect, useState } from "react"
import Button from "@mui/material/Button"
import { useRouter } from "next/navigation"

export function Header() {
  const [username, setUsername] = useState("")

  const router = useRouter()

  useEffect(() => {
    const cookies = parseCookies()
    const token = cookies.token

    fetch("http://localhost:5004/v1/auth/me", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(async (res) => {
        const text = await res.text()
        return text ? JSON.parse(text) : null
      })
  }, [])

  const handleLogout = async () => {
    await fetch("http://localhost:5004/v1/auth/logout", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${parseCookies().token}`,
      },
    })
    destroyCookie(null, "token", { path: "/" })
    router.push("/login")
  }

  return (
    <>
      <header className="h-16 bg-white border-b border-(--border) flex items-center justify-between px-6 shadow-sm">
        <span className="text-(--foreground) font-medium">
          Bienvenido,{" "}
          <span className="text-(--primary) font-semibold">{username}</span>
        </span>

        <Button
          variant="outlined"
          color="error"
          onClick={handleLogout}
          size="small"
        >
          Cerrar sesión
        </Button>
      </header>
    </>
  )
}
