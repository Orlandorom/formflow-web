/**
 * Sidebar Component
 * Navegación lateral para rutas autenticadas
 */

"use client";

import { useAuth } from "@/hooks/useAuth";
import { ROUTES } from "@/lib/constants";
import {
  BarChart,
  FileText,
  Home,
  Inbox,
  LogOut,
  Settings,
  Tags,
  Users,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const menuItems = [
  {
    href: ROUTES.AUTH.DASHBOARD,
    label: "Dashboard",
    icon: Home,
    roles: ["Administrador", "Analista", "Auditor"],
  },
  {
    href: ROUTES.AUTH.FORMULARIOS,
    label: "Formularios",
    icon: FileText,
    roles: ["Administrador", "Analista", "Auditor"],
  },
  {
    href: ROUTES.AUTH.MIS_FORMULARIOS,
    label: "Mis Formularios",
    icon: Inbox,
    roles: ["Analista"],
  },
  {
    href: ROUTES.AUTH.USUARIOS,
    label: "Usuarios",
    icon: Users,
    roles: ["Administrador"],
  },
  {
    href: ROUTES.AUTH.CATEGORIAS,
    label: "Categorías",
    icon: Tags,
    roles: ["Administrador"],
  },
  {
    href: ROUTES.AUTH.REPORTES,
    label: "Reportes",
    icon: BarChart,
    roles: ["Administrador", "Auditor"],
  },
];

export function Sidebar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();

  const visibleItems = menuItems.filter(
    (item) => !user || item.roles.includes(user.role),
  );

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  };

  return (
    <aside className="w-64 bg-gradient-to-b from-gray-900 to-gray-800 text-white h-screen overflow-y-auto fixed left-0 top-0">
      {/* Logo */}
      <div className="p-6 border-b border-gray-700">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-lg flex items-center justify-center">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold">FormFlow</h1>
            <p className="text-xs text-gray-400">Sistema de Formularios</p>
          </div>
        </div>
      </div>

      {/* User Info */}
      {user && (
        <div className="px-6 py-4 border-b border-gray-700">
          <p className="text-sm font-medium">{user.nombre}</p>
          <p className="text-xs text-gray-400">{user.email}</p>
          <span className="inline-block mt-2 px-2 py-1 text-xs font-semibold bg-blue-600 text-white rounded">
            {user.role}
          </span>
        </div>
      )}

      {/* Menu */}
      <nav className="p-6 space-y-2">
        {visibleItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href || pathname.startsWith(item.href + "/");

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-gray-300 hover:bg-gray-700 hover:text-white"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Logout & Settings */}
      <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-gray-700 bg-gray-900">
        <div className="space-y-2">
          <Link
            href={ROUTES.AUTH.DASHBOARD}
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-700 hover:text-white transition-colors"
          >
            <Settings className="w-5 h-5" />
            <span className="text-sm font-medium">Configuración</span>
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-red-600 hover:text-white transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span className="text-sm font-medium">Cerrar Sesión</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
