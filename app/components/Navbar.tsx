export default function Navbar() {
  return (
    <>
      <nav className="w-full flex items-center justify-between px-8 py-4 bg-(--sidebar) text-white">
        <span>
          <h3 className="text-(--primary) text-3xl">NexusERP</h3>
        </span>

        <div className="flex gap-8">
          <a href="#features">Características</a>
          <a href="#contacto">Contacto</a>
        </div>

        <div className="flex gap-4">
          <a
            className="border border-(--primary) bg-transparent text-white px-6 py-3 rounded-lg"
            href="/login"
          >
            Inicia sesión
          </a>
          <a
            className="border border-(--primary) bg-transparent text-white px-6 py-3 rounded-lg"
            href="/register"
          >
            Registrate
          </a>
        </div>
      </nav>
    </>
  )
}
