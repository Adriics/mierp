"use client"

import Button from "@mui/material/Button"
import Link from "next/link"
export function Sidebar() {
  return (
    <>
      <section>
        <aside className="w-64 h-screen bg-(--sidebar) flex flex-col p-6">
          <h3 className="text-(--primary) mb-8">NexusERP</h3>

          <div className="text-white flex-1">
            <nav>
              <ul>
                <li>
                  <Link href="/dashboard/leads">Leads</Link>
                </li>

                <li>
                  <Link href="/dashboard/products">Productos</Link>
                </li>
                <li>
                  <Link href="/dashboard/budgets">Presupuestos</Link>
                </li>
                <li>
                  <Link href="/dashboard/invoices">Facturas</Link>
                </li>
                <li>
                  <Link href="/dashboard/users">Usuarios</Link>
                </li>
                <li>
                  <Link href="/dashboard/metrics">Métricas</Link>
                </li>
              </ul>
            </nav>
          </div>

          <div className="mt-auto">
            <Button>Cerrar sesión</Button>
          </div>
        </aside>
      </section>
    </>
  )
}
