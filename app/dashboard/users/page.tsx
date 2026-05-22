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
import { User } from "@/app/types/User"
import { useRouter } from "next/navigation"


export default function UsersDashboardPage() {
    const [users, setUsers] = useState<User[]>([])

    const router = useRouter()

    useEffect(() => {
        const token = parseCookies().token
        fetch("http://localhost:5004/v1/users", {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })
            .then((res) => res.json())
            .then((data) => setUsers(data))
    }, [])

    const createUser = () => {
        router.push("/create/users")
    }

    return (
        <>
            <section>
                <TableContainer component={Paper}>
                    <Table sx={{ minWidth: 650 }} aria-label="simple table">
                        <TableHead>
                            <TableRow>
                                <TableCell>Usuarios</TableCell>
                                <TableCell align="right">
                                    <Button onClick={createUser}>+ Nuevo Usuario</Button>
                                </TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell>Nombre</TableCell>
                                <TableCell align="right">Email</TableCell>
                                <TableCell align="right">Telefono</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {users.map((row) => (
                                <TableRow
                                    key={row.name}
                                    sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                                >
                                    <TableCell component="th" scope="row">
                                        {row.name}
                                    </TableCell>
                                    <TableCell align="right">{row.email}</TableCell>
                                    <TableCell align="right">{row.phone}</TableCell>
                                    <TableCell align="right">
                                        <Link href={`/dashboard/users/${row.id}`}>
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
