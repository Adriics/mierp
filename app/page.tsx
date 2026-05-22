import { Features } from "./components/Features"
import { Footer } from "./components/Footer"
import { Hero } from "./components/Hero"
import Navbar from "./components/Navbar"

export default function Home() {
  return (
    <main className="min-h-screen bg-[(var(--background))]">
      <div>
        <Navbar />
        <Hero
          title="NexusERP"
          slogan="Gestiona tu negocio, impulsa tu crecimiento"
          description="NexusERP es la plataforma todo en uno para gestionar leads, productos, presupuestos, facturas y métricas"
        />
        <Features
          features={[
            {
              id: "1",
              icon: "🎯",
              title: "Gestión de Leads",
              description:
                "Seguimiento comercial completo, estados y comentarios internos",
            },
            {
              id: "2",
              icon: "📦",
              title: "Productos y Precios",
              description:
                "Catálogo integrado con Stripe para gestionar cobros",
            },
            {
              id: "3",
              icon: "📄",
              title: "Presupuestos y Facturas",
              description: "Genera PDFs y cobra online con enlace de pago",
            },
            {
              id: "4",
              icon: "📊",
              title: "Métricas",
              description:
                "Análisis del rendimiento de tu negocio en tiempo real",
            },
          ]}
        />
        <Footer />
      </div>
    </main>
  )
}
