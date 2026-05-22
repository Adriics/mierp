"use client"

import { Lead } from "@/app/types/Lead"
import { parseCookies } from "nookies"
import { useState, useEffect } from "react"
import { use } from "react"
import Button from "@mui/material/Button"
import { Comment } from "@/app/types/Comment"
import TextField from "@mui/material/TextField"
import FormControl from "@mui/material/FormControl"
import InputLabel from "@mui/material/InputLabel"
import Select from "@mui/material/Select"
import MenuItem from "@mui/material/MenuItem"
import Link from "next/link"

export default function LeadDashboardPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const [lead, setLead] = useState<Lead | null>(null)
  const [comments, setComments] = useState<Comment[]>([])
  const [newComment, setNewComment] = useState("")

  useEffect(() => {
    const token = parseCookies().token
    fetch(`http://localhost:5004/v1/leads/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(async (res) => {
        const text = await res.text()
        return text ? JSON.parse(text) : null
      })
      .then((data) => setLead(data))
  }, [])

  const handleAddComment = async () => {
    const token = parseCookies().token
    await fetch(`http://localhost:5004/v1/leads/${id}/comments`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: crypto.randomUUID(),
        content: newComment,
      }),
    })
    setNewComment("")
    fetchComments()
  }

  const fetchComments = async () => {
    const token = parseCookies().token
    const data = await fetch(`http://localhost:5004/v1/leads/${id}/comments`, {
      headers: { Authorization: `Bearer ${token}` },
    }).then(async (res) => {
      const text = await res.text()
      return text ? JSON.parse(text) : []
    })
    setComments(data)
  }

  useEffect(() => {
    fetchComments()
  }, [])

  const handleStatusChange = async (newStatus: string) => {
    const token = parseCookies().token
    await fetch(`http://localhost:5004/v1/leads/${id}/status`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status: newStatus }),
    })
    setLead({ ...lead, status: newStatus } as Lead)
  }

  return (
    <>
      <section className="w-full bg-(--background)">
        <div className="w-full px-10 flex flex-col items-center">
          <header className="w-full flex justify-between">
            <Button>Volver</Button>
            <Link href={`/create/budgets/${id}`}>Nuevo Presupuesto</Link>
            <h2 className="position-right">Lead: {lead?.name}</h2>
          </header>

          {/* Info del Lead */}
          <section className="py-6 w-full max-w-2xl">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-xl font-semibold text-(--foreground) pb-5">
                Info del Lead
              </h3>
              <div className="flex flex-col">
                <span>Nombre: {lead?.name}</span>
                <span>Email: {lead?.email}</span>
                <span>Teléfono: {lead?.phone}</span>
                <span className="pb-5">Estado: {lead?.status}</span>
                <FormControl fullWidth>
                  <InputLabel id="status-select-label">Estado</InputLabel>
                  <Select
                    labelId="status-select-label"
                    id="status-select"
                    value={lead?.status ?? ""}
                    label="Estado"
                    onChange={(e) => handleStatusChange(e.target.value)}
                  >
                    <MenuItem value="new">Nuevo</MenuItem>
                    <MenuItem value="contacted">Contactado</MenuItem>
                    <MenuItem value="proposal">Propuesta enviada</MenuItem>
                    <MenuItem value="won" className="text-(--accent)">
                      Ganado
                    </MenuItem>
                    <MenuItem value="lost" className="text-(--danger)">
                      Perdido
                    </MenuItem>
                  </Select>
                </FormControl>
              </div>
            </div>
          </section>

          {/* Comentarios */}
          <section className="py-6 w-full max-w-2xl">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-xl font-semibold text-(--foreground) pb-5">
                Comentarios
              </h3>
              {comments.map((comment) => (
                <div
                  key={comment.id}
                  className="border-b border-(--border) pb-3 mb-3"
                >
                  {comment.content}
                  <span className="text-xs text-(--text-secondary) block mt-1">
                    {new Date(comment.createdAt).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Añadir comentario */}
          <section className="py-6 w-full max-w-2xl">
            <div className="bg-white rounded-lg shadow-sm p-6 flex gap-4">
              <TextField
                fullWidth
                id="outlined-multiline-static"
                label="Escribe un comentario"
                multiline
                rows={4}
                onChange={(e) => setNewComment(e.target.value)}
              />
              <Button onClick={handleAddComment}>Agregar comentario</Button>
            </div>
          </section>
        </div>
      </section>
    </>
  )
}
