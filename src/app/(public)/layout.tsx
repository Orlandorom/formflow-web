/**
 * Layout para rutas públicas
 * Grupo de ruta: (public)
 * No requiere autenticación
 */

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header simple para rutas públicas */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg" />
              <span className="text-xl font-bold text-gray-900">FormFlow</span>
            </div>
            <p className="text-sm text-gray-600">
              Sistema de Gestión de Formularios
            </p>
          </div>
        </nav>
      </header>

      {/* Contenido principal */}
      <main>{children}</main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8 mt-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-white font-semibold mb-4">FormFlow</h3>
              <p className="text-sm">
                Sistema integral de gestión de formularios y solicitudes
              </p>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Enlaces</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="/" className="hover:text-white transition">
                    Inicio
                  </a>
                </li>
                <li>
                  <a href="/formulario" className="hover:text-white transition">
                    Enviar Solicitud
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Contacto</h3>
              <p className="text-sm">
                Para soporte técnico, comuníquese con el equipo de
                administración
              </p>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-sm">
            <p>&copy; 2024 FormFlow. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
