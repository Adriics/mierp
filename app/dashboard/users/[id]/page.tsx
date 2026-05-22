"use client"

import { parseCookies } from "nookies"
import { useState, useEffect } from "react"
import { use } from "react"
import Button from "@mui/material/Button"
import { User } from "@/app/types/User"

export default function UserDashboardPage({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = use(params)
    const [user, setUser] = useState<User | null>(null)

    useEffect(() => {
        const token = parseCookies().token

        fetch(`http://localhost:5004/v1/users/${id}`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })
            .then(async (res) => {
                if (!res.ok) throw new Error("Request failed")
                return res.json()
            })
            .then((data) => setUser(data))
            .catch(console.error)
    }, [id])

    return (
        <>
            <section className="w-full bg-(--background)">
                <div className="w-full px-10 flex flex-col items-center">
                    <header className="w-full flex justify-between">
                        <Button>Volver</Button>
                        <h2 className="position-right">Usuario: {user?.name}</h2>
                    </header>

                    <section className="py-6 w-full max-w-2xl">
                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <h3 className="text-xl font-semibold text-(--foreground) pb-5">
                                Info del Usuario
                            </h3>
                            <div className="flex flex-col">
                                <span>Nombre: {user?.name}</span>
                                <span>Email: {user?.email}</span>
                                <span>Teléfono: {user?.phone}</span>
                                <span>Miembro desde: {user?.createdAt}</span>
                            </div>
                        </div>
                    </section>

                </div>
            </section>
        </>
    )
}
