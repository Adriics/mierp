export function Footer() {
  return (
    <>
      <section className="bg-(--sidebar) text-white h-auto p-10">
        <div className="grid grid-cols-3">
          <div>
            <h4 className="pb-4 text-(--primary)">NexusERP</h4>
            <span className="text-xs">
              La plataforma todo en uno para gestionar tu negocio de manera
              moderna.
            </span>
          </div>
          <div className="mx-30">
            <h4 className="pb-4">Links</h4>
            <ul className="text-xs">
              <li>
                <a href="#features">Características</a>
              </li>
              <li>
                <a href="#">Pricing</a>
              </li>
              <li>
                <a href="#">Sobre nosotros</a>
              </li>
            </ul>
          </div>
          <div className="flex flex-col">
            <h4 className="pb-4">Contacto</h4>
            <span className="text-xs pb-2">
              Email: adrian.calvache@stnicolau.com
            </span>
            <span className="text-xs">Teléfono: 654718564</span>
          </div>
        </div>
        <footer className="border-t py-4 text-xs">
          <span>© 2026 NexusERP. Todos los derechos reservados.</span>
        </footer>
      </section>
    </>
  )
}
