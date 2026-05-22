"use client"

import Button from "@mui/material/Button"
import Chip from "@mui/material/Chip"

import { invoiceStatusColor, invoiceStatusLabel } from "./invoiceViewUtils"

type Props = {
  createdAt?: string
  status?: string
  onBack: () => void
}

export default function InvoiceTopBar({ createdAt, status, onBack }: Props) {
  return (
    <div className="w-full max-w-5xl flex items-center justify-between gap-4">
      <Button variant="text" onClick={onBack}>
        Volver
      </Button>

      <div className="flex items-center gap-3">
        <Chip
          size="small"
          label={invoiceStatusLabel(status)}
          color={invoiceStatusColor(status)}
          variant="outlined"
        />
        <p className="text-sm text-(--text-secondary)">
          {createdAt ? new Date(createdAt).toLocaleString() : "—"}
        </p>
      </div>
    </div>
  )
}

