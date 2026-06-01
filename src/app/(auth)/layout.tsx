/**
 * Layout para rutas autenticadas
 * Grupo de ruta: (auth)
 * Requiere autenticación
 */

export const dynamic = "force-dynamic";

import { Sidebar } from "@/components/layout/Sidebar";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 ml-64 bg-gray-50 min-h-screen">
        <div className="container mx-auto px-6 py-8">{children}</div>
      </main>
    </div>
  );
}
