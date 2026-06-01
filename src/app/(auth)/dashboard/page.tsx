import { DashboardCards } from "@/components/layout/DashboardCards";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart3,
  ClipboardList,
  FileText,
  Plus,
  Settings,
  Users,
} from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Dashboard - FormFlow",
  description: "Panel de control de FormFlow",
};

export default function DashboardPage() {
  // Tarjetas principales del dashboard
  const mainCards = [
    {
      title: "Crear Formulario",
      description: "Inicia un nuevo formulario para recopilar información",
      icon: Plus,
      href: "/formularios/nuevo",
      buttonText: "Crear Nuevo",
      variant: "create" as const,
    },
    {
      title: "Administrar Formularios",
      description: "Gestiona y supervisa todos tus formularios",
      icon: ClipboardList,
      href: "/formularios",
      buttonText: "Ver Formularios",
      variant: "manage" as const,
    },
  ];

  return (
    <div className="container mx-auto px-4 py-6 space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-gray-600">
          Bienvenido a FormFlow. Gestiona tus formularios y accede a todas las
          herramientas disponibles.
        </p>
      </div>

      {/* Sección Principal: Crear y Administrar */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">
            Acciones Principales
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            Las herramientas más importantes para gestionar formularios
          </p>
        </div>
        <DashboardCards cards={mainCards} />
      </section>

      {/* Estadísticas rápidas */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">
            Resumen Rápido
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            Estadísticas de tu actividad reciente
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Card Formularios Pendientes */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-500">
                Formularios Pendientes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end gap-2">
                <span className="text-3xl font-bold text-amber-600">0</span>
                <span className="text-xs text-gray-500 pb-1">formularios</span>
              </div>
            </CardContent>
          </Card>

          {/* Card Formularios Completados */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-500">
                Formularios Completados
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end gap-2">
                <span className="text-3xl font-bold text-green-600">0</span>
                <span className="text-xs text-gray-500 pb-1">formularios</span>
              </div>
            </CardContent>
          </Card>

          {/* Card Respuestas Recibidas */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-500">
                Respuestas Recibidas
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end gap-2">
                <span className="text-3xl font-bold text-blue-600">0</span>
                <span className="text-xs text-gray-500 pb-1">respuestas</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Acceso Rápido Adicional */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Acceso Rápido</h2>
          <p className="text-sm text-gray-600 mt-1">
            Herramientas y configuraciones adicionales
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card Categorías */}
          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Categorías</CardTitle>
                <FileText className="h-5 w-5 text-gray-400" />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-gray-600">Organiza tus formularios</p>
            </CardContent>
          </Card>

          {/* Card Reportes */}
          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Reportes</CardTitle>
                <BarChart3 className="h-5 w-5 text-gray-400" />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-gray-600">
                Visualiza métricas y datos
              </p>
            </CardContent>
          </Card>

          {/* Card Usuarios */}
          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Usuarios</CardTitle>
                <Users className="h-5 w-5 text-gray-400" />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-gray-600">Gestiona el equipo</p>
            </CardContent>
          </Card>

          {/* Card Configuración */}
          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Configuración</CardTitle>
                <Settings className="h-5 w-5 text-gray-400" />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-gray-600">Personaliza tu cuenta</p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
