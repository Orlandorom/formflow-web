# 📘 FormFlow Frontend — AI Agent Development Standards

> **Versión:** 1.0  
> **Proyecto:** FormFlow — Sistema de Gestión de Formularios  
> **Stack:** Next.js 14 (App Router) + TypeScript + Tailwind CSS + shadcn/ui  
> **Nivel:** Semi-senior

---

## 🎯 Objetivo de este documento

Este documento establece los estándares, patrones y convenciones que todo agente de IA debe seguir al generar vistas, componentes y páginas para el frontend de FormFlow. **Ningún código debe generarse sin consultar primero esta guía.**

---

## 📁 Estructura del Proyecto

```
formflow-web/
├── src/
│   ├── app/
│   │   ├── (public)/              # Portal público (sin autenticación)
│   │   │   ├── layout.tsx         # Layout limpio, sin sidebar
│   │   │   └── formulario/
│   │   │       └── page.tsx       # /formulario — Envío público
│   │   │
│   │   ├── (auth)/                # Panel autenticado (requiere JWT)
│   │   │   ├── layout.tsx         # Layout con sidebar + header
│   │   │   ├── dashboard/
│   │   │   │   └── page.tsx       # /dashboard
│   │   │   ├── formularios/
│   │   │   │   ├── page.tsx       # /formularios — Listado
│   │   │   │   └── [id]/
│   │   │   │       └── page.tsx   # /formularios/:id — Detalle
│   │   │   ├── mis-formularios/   # Solo Analistas
│   │   │   │   └── page.tsx
│   │   │   ├── usuarios/          # Solo Admin
│   │   │   │   └── page.tsx
│   │   │   ├── categorias/        # Solo Admin
│   │   │   │   └── page.tsx
│   │   │   └── reportes/
│   │   │       └── page.tsx
│   │   │
│   │   ├── api/
│   │   │   └── auth/
│   │   │       └── session/
│   │   │           └── route.ts   # Manejo de cookies HttpOnly
│   │   │
│   │   ├── layout.tsx             # Root layout (providers)
│   │   ├── globals.css
│   │   └── page.tsx               # Redirect a /formulario
│   │
│   ├── components/
│   │   ├── ui/                    # shadcn/ui (NO MODIFICAR)
│   │   ├── layout/
│   │   │   ├── PublicLayout.tsx
│   │   │   ├── AuthLayout.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Header.tsx
│   │   │   └── RoleBasedNav.tsx
│   │   ├── forms/
│   │   │   ├── FormularioPublico.tsx
│   │   │   ├── LoginForm.tsx
│   │   │   └── DynamicFields.tsx
│   │   ├── tables/
│   │   │   ├── DataTable.tsx
│   │   │   └── Pagination.tsx
│   │   ├── modals/
│   │   │   ├── CambioEstadoModal.tsx
│   │   │   ├── AsignacionModal.tsx
│   │   │   └── DevolucionModal.tsx
│   │   └── shared/
│   │       ├── EstadoBadge.tsx
│   │       ├── LoadingSpinner.tsx
│   │       ├── ErrorBoundary.tsx
│   │       └── EmptyState.tsx
│   │
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   ├── useFormularios.ts
│   │   ├── useCategorias.ts
│   │   └── useUsuarios.ts
│   │
│   ├── lib/
│   │   ├── utils.ts               # cn() + helpers
│   │   ├── api.ts                 # Axios instance
│   │   └── constants.ts           # Enums, estados, roles
│   │
│   ├── services/
│   │   ├── auth.service.ts
│   │   ├── formulario.service.ts
│   │   ├── categoria.service.ts
│   │   └── usuario.service.ts
│   │
│   └── types/
│       └── index.ts               # Interfaces globales
│
├── public/
├── .vscode/
├── tailwind.config.ts
├── next.config.ts
└── package.json
```

---

## 🏗️ Reglas de Arquitectura

### 1. App Router (Obligatorio)

- Usar **App Router** de Next.js 14. **NO usar Pages Router.**
- Las rutas públicas van en `(public)/`.
- Las rutas protegidas van en `(auth)/`.
- Los grupos `(public)` y `(auth)` **no afectan la URL**.

### 2. Server vs Client Components

| Tipo                 | Uso                                               | Directiva             |
| -------------------- | ------------------------------------------------- | --------------------- |
| **Server Component** | Layouts, páginas que solo leen datos, SEO         | Ninguna (por defecto) |
| **Client Component** | Formularios interactivos, modales, hooks, eventos | `'use client'`        |

**Regla de oro:**

- Si usa `useState`, `useEffect`, `onClick`, `react-hook-form` → `'use client'`
- Si solo muestra datos o hace fetch inicial → Server Component
- **NO usar `'use client'` en layouts raíz.**

### 3. Fetching de Datos

```typescript
// ✅ CORRECTO: Server Component
async function FormulariosPage() {
  const formularios = await api.get('/formularios'); // fetch directo
  return <DataTable data={formularios} />;
}

// ✅ CORRECTO: Client Component con hook
'use client';
function FormulariosPage() {
  const { data, isLoading } = useFormularios(); // React Query / SWR
  return <DataTable data={data} />;
}

// ❌ INCORRECTO: Mezclar ambos en un mismo archivo
```

---

## 🎨 Sistema de Diseño

### Paleta de Colores (Estados del Formulario)

Usar SIEMPRE estas clases de Tailwind para los estados. **No inventar colores.**

| Estado      | Clase Tailwind                      | Hex       | Uso        |
| ----------- | ----------------------------------- | --------- | ---------- |
| Recibido    | `bg-gray-500` / `text-gray-500`     | `#6B7280` | Chip/badge |
| Asignado    | `bg-blue-500` / `text-blue-500`     | `#3B82F6` | Chip/badge |
| En Gestión  | `bg-amber-500` / `text-amber-500`   | `#F59E0B` | Chip/badge |
| En Revisión | `bg-purple-500` / `text-purple-500` | `#8B5CF6` | Chip/badge |
| Aprobado    | `bg-green-500` / `text-green-500`   | `#10B981` | Chip/badge |
| Rechazado   | `bg-red-500` / `text-red-500`       | `#EF4444` | Chip/badge |
| Devuelto    | `bg-orange-500` / `text-orange-500` | `#F97316` | Chip/badge |

### Tipografía

- **Headings:** `text-2xl font-bold tracking-tight` (páginas), `text-xl font-semibold` (secciones)
- **Body:** `text-sm text-gray-600` (descripciones), `text-base` (contenido)
- **Labels:** `text-sm font-medium text-gray-700`
- **Errores:** `text-sm text-red-500 mt-1`

### Espaciado

- Contenedor principal: `container mx-auto px-4 py-6`
- Cards: `p-6 rounded-lg border bg-white shadow-sm`
- Gap entre secciones: `space-y-6`
- Gap entre elementos: `gap-4`

---

## 🧩 Componentes Base (shadcn/ui)

### Instalación de componentes

```bash
npx shadcn-ui@latest add button
npx shadcn-ui@latest add input
npx shadcn-ui@latest add label
npx shadcn-ui@latest add select
npx shadcn-ui@latest add table
npx shadcn-ui@latest add dialog
npx shadcn-ui@latest add dropdown-menu
npx shadcn-ui@latest add badge
npx shadcn-ui@latest add card
npx shadcn-ui@latest add toast
npx shadcn-ui@latest add tabs
npx shadcn-ui@latest add textarea
npx shadcn-ui@latest add sheet
npx shadcn-ui@latest add skeleton
npx shadcn-ui@latest add alert
npx shadcn-ui@latest add avatar
npx shadcn-ui@latest add separator
npx shadcn-ui@latest add tooltip
```

### Uso correcto de componentes shadcn

```tsx
// ✅ CORRECTO: Importar desde @/components/ui
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";

// ✅ CORRECTO: Composición de componentes
<Card>
  <CardHeader>
    <CardTitle>Título</CardTitle>
    <CardDescription>Descripción</CardDescription>
  </CardHeader>
  <CardContent>
    <form className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" placeholder="correo@ejemplo.com" />
      </div>
      <Button type="submit">Enviar</Button>
    </form>
  </CardContent>
</Card>;

// ❌ INCORRECTO: Crear componentes nativos cuando existe shadcn
// ❌ NO: <button className="px-4 py-2 bg-blue-500">Click</button>
// ✅ SI: <Button>Click</Button>
```

---

## 🔐 Autenticación y Autorización

### Flujo de Auth

1. Login → POST `/api/auth/login` → recibe `{ accessToken, refreshToken }`
2. Guardar en **cookie HttpOnly** vía API Route interna `/api/auth/session`
3. Axios interceptor lee la cookie y envía `Authorization: Bearer <token>`
4. Hook `useAuth()` lee el usuario del JWT decodificado

### Hook useAuth (Patrón obligatorio)

```typescript
// src/hooks/useAuth.ts
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface User {
  id: string;
  email: string;
  name: string;
  role: "Administrador" | "Analista" | "Auditor";
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Decodificar JWT de cookie o llamar a /api/auth/me
    const checkAuth = async () => {
      try {
        const res = await fetch("/api/auth/session");
        if (!res.ok) throw new Error("No autenticado");
        const data = await res.json();
        setUser(data.user);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    checkAuth();
  }, []);

  const logout = async () => {
    await fetch("/api/auth/session", { method: "DELETE" });
    setUser(null);
    router.push("/login");
  };

  return { user, loading, logout, isAuthenticated: !!user };
}
```

### Middleware de rutas (Next.js)

```typescript
// middleware.ts (raíz del proyecto)
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const token = request.cookies.get("accessToken")?.value;
  const isAuthPage = request.nextUrl.pathname.startsWith("/login");
  const isPublicPage = request.nextUrl.pathname === "/formulario";
  const isApiAuth = request.nextUrl.pathname.startsWith("/api/auth");

  // Permitir rutas públicas y API auth
  if (isPublicPage || isApiAuth) return NextResponse.next();

  // Redirigir a login si no hay token
  if (!token && !isAuthPage) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Redirigir a dashboard si ya está logueado y va a login
  if (token && isAuthPage) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|public).*)"],
};
```

### Control de acceso por rol

```tsx
// ✅ CORRECTO: Mostrar/ocultar según rol
function Sidebar() {
  const { user } = useAuth();

  return (
    <nav>
      <NavItem href="/dashboard" icon={<Home />}>
        Dashboard
      </NavItem>
      <NavItem href="/formularios" icon={<FileText />}>
        Formularios
      </NavItem>

      {user?.role === "Administrador" && (
        <>
          <NavItem href="/usuarios" icon={<Users />}>
            Usuarios
          </NavItem>
          <NavItem href="/categorias" icon={<Tags />}>
            Categorías
          </NavItem>
          <NavItem href="/reportes" icon={<BarChart />}>
            Reportes
          </NavItem>
        </>
      )}

      {user?.role === "Analista" && (
        <NavItem href="/mis-formularios" icon={<Inbox />}>
          Mis Formularios
        </NavItem>
      )}

      {user?.role === "Auditor" && (
        <NavItem href="/reportes" icon={<BarChart />}>
          Reportes
        </NavItem>
      )}
    </nav>
  );
}
```

---

## 📝 Formularios (react-hook-form + zod)

### Patrón obligatorio para todo formulario

```tsx
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/use-toast";

// 1. Schema Zod
const schema = z.object({
  titulo: z.string().min(3, "Mínimo 3 caracteres").max(100, "Máximo 100"),
  descripcion: z.string().min(10, "Mínimo 10 caracteres"),
  categoriaId: z.string().uuid("Seleccione una categoría válida"),
  solicitanteNombre: z.string().min(2, "Nombre requerido"),
  solicitanteEmail: z.string().email("Email inválido"),
  datosAdicionales: z.record(z.string()).optional(),
});

type FormData = z.infer<typeof schema>;

// 2. Componente
export function FormularioPublico() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    try {
      const response = await api.post("/formularios", data);
      toast({
        title: "¡Formulario enviado!",
        description: `Número de radicado: ${response.data.numeroRadicado}`,
      });
      reset();
    } catch (error: any) {
      toast({
        title: "Error al enviar",
        description: error.response?.data?.message || "Intente nuevamente",
        variant: "destructive",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="titulo">Título *</Label>
        <Input id="titulo" {...register("titulo")} />
        {errors.titulo && (
          <p className="text-sm text-red-500">{errors.titulo.message}</p>
        )}
      </div>

      {/* Más campos... */}

      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? "Enviando..." : "Enviar Formulario"}
      </Button>
    </form>
  );
}
```

### Reglas de validación

- **Siempre usar Zod** para validación de esquemas.
- **Siempre mostrar mensajes de error** debajo de cada campo.
- **Deshabilitar el botón** mientras se envía (`isSubmitting`).
- **Mostrar toast** al finalizar (éxito o error).
- **Resetear formulario** tras envío exitoso.

---

## 📊 Tablas y Listados

### Patrón DataTable

```tsx
"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

interface Formulario {
  id: string;
  numeroRadicado: string;
  titulo: string;
  estado: EstadoFormulario;
  categoria: string;
  fechaCreacion: string;
  solicitanteNombre: string;
}

const estadoColors = {
  Recibido: "bg-gray-500",
  Asignado: "bg-blue-500",
  EnGestion: "bg-amber-500",
  EnRevision: "bg-purple-500",
  Aprobado: "bg-green-500",
  Rechazado: "bg-red-500",
  Devuelto: "bg-orange-500",
};

export function FormulariosTable({ data }: { data: Formulario[] }) {
  const router = useRouter();

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Radicado</TableHead>
            <TableHead>Título</TableHead>
            <TableHead>Categoría</TableHead>
            <TableHead>Estado</TableHead>
            <TableHead>Solicitante</TableHead>
            <TableHead>Fecha</TableHead>
            <TableHead className="text-right">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.length === 0 ? (
            <TableRow>
              <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                No se encontraron formularios
              </TableCell>
            </TableRow>
          ) : (
            data.map((form) => (
              <TableRow
                key={form.id}
                className="cursor-pointer hover:bg-gray-50"
              >
                <TableCell className="font-medium">
                  {form.numeroRadicado}
                </TableCell>
                <TableCell>{form.titulo}</TableCell>
                <TableCell>{form.categoria}</TableCell>
                <TableCell>
                  <Badge className={estadoColors[form.estado]}>
                    {form.estado}
                  </Badge>
                </TableCell>
                <TableCell>{form.solicitanteNombre}</TableCell>
                <TableCell>
                  {new Date(form.fechaCreacion).toLocaleDateString("es-CO")}
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => router.push(`/formularios/${form.id}`)}
                  >
                    Ver detalle
                  </Button>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
```

### Reglas de tablas

- **Siempre manejar estado vacío** (empty state).
- **Siempre formatear fechas** a `es-CO`.
- **Chips de estado con colores fijos** (ver paleta arriba).
- **Fila clickeable** para ir al detalle.
- **Paginación** si hay más de 10 items.

---

## 🎭 Modales y Acciones

### Modal de Cambio de Estado

```tsx
"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useState } from "react";

interface CambioEstadoModalProps {
  formularioId: string;
  estadoActual: string;
  nuevoEstado: string;
  onConfirm: (motivo: string) => Promise<void>;
  trigger: React.ReactNode;
}

export function CambioEstadoModal({
  formularioId,
  estadoActual,
  nuevoEstado,
  onConfirm,
  trigger,
}: CambioEstadoModalProps) {
  const [motivo, setMotivo] = useState("");
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleConfirm = async () => {
    setLoading(true);
    try {
      await onConfirm(motivo);
      setOpen(false);
      setMotivo("");
    } finally {
      setLoading(false);
    }
  };

  const requiereMotivo =
    nuevoEstado === "Devuelto" || nuevoEstado === "Rechazado";

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Cambiar Estado</DialogTitle>
          <DialogDescription>
            Cambiar de <strong>{estadoActual}</strong> a{" "}
            <strong>{nuevoEstado}</strong>
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {requiereMotivo && (
            <div className="space-y-2">
              <Label htmlFor="motivo">Motivo *</Label>
              <Textarea
                id="motivo"
                placeholder="Ingrese el motivo del cambio..."
                value={motivo}
                onChange={(e) => setMotivo(e.target.value)}
                minLength={20}
              />
              <p className="text-xs text-gray-500">Mínimo 20 caracteres</p>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancelar
          </Button>
          <Button
            onClick={handleConfirm}
            disabled={loading || (requiereMotivo && motivo.length < 20)}
          >
            {loading ? "Procesando..." : "Confirmar"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
```

---

## 🔄 Estados de Carga y Error

### Loading Spinner

```tsx
// components/shared/LoadingSpinner.tsx
export function LoadingSpinner({ className }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600" />
    </div>
  );
}
```

### Empty State

```tsx
// components/shared/EmptyState.tsx
import { FileX } from "lucide-react";

interface EmptyStateProps {
  title?: string;
  description?: string;
}

export function EmptyState({
  title = "No hay datos",
  description = "No se encontraron registros para mostrar.",
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <FileX className="h-12 w-12 text-gray-400 mb-4" />
      <h3 className="text-lg font-medium text-gray-900">{title}</h3>
      <p className="text-sm text-gray-500 mt-1">{description}</p>
    </div>
  );
}
```

### Error Boundary

```tsx
// components/shared/ErrorBoundary.tsx
"use client";

import { Component, ReactNode } from "react";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <div className="flex flex-col items-center justify-center min-h-[400px] p-6">
            <AlertCircle className="h-12 w-12 text-red-500 mb-4" />
            <h2 className="text-xl font-semibold text-gray-900">
              Algo salió mal
            </h2>
            <p className="text-sm text-gray-500 mt-2 mb-4">
              {this.state.error?.message || "Error inesperado"}
            </p>
            <Button onClick={() => window.location.reload()}>
              Recargar página
            </Button>
          </div>
        )
      );
    }

    return this.props.children;
  }
}
```

---

## 📱 Responsive Design

### Breakpoints

| Breakpoint | Tailwind | Uso       |
| ---------- | -------- | --------- |
| Mobile     | default  | < 640px   |
| Tablet     | `sm:`    | >= 640px  |
| Desktop    | `md:`    | >= 768px  |
| Wide       | `lg:`    | >= 1024px |

### Reglas responsive

```tsx
// ✅ CORRECTO: Mobile-first
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

// ✅ CORRECTO: Sidebar colapsable
<aside className="hidden lg:block w-64">...</aside>

// ✅ CORRECTO: Tabla scrollable en móvil
<div className="overflow-x-auto">
  <Table>...</Table>
</div>

// ❌ INCORRECTO: Desktop-first
<div className="grid-cols-3 sm:grid-cols-1"> // ¡Al revés!
```

---

## 🌐 API Client (Axios)

### Configuración base

```typescript
// src/lib/api.ts
import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

// Request interceptor
api.interceptors.request.use(
  async (config) => {
    // Leer token de cookie HttpOnly vía API route interna
    if (typeof window !== "undefined") {
      try {
        const res = await fetch("/api/auth/session");
        const { accessToken } = await res.json();
        if (accessToken) {
          config.headers.Authorization = `Bearer ${accessToken}`;
        }
      } catch {
        // No hay token
      }
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // 401 → intentar refresh
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        await fetch("/api/auth/refresh", { method: "POST" });
        return api(originalRequest);
      } catch {
        window.location.href = "/login";
      }
    }

    // 403 → forbidden
    if (error.response?.status === 403) {
      // Mostrar toast o redirigir
      console.error("No tiene permisos para esta acción");
    }

    return Promise.reject(error);
  },
);

export default api;
```

---

## 📋 Tipos Globales

```typescript
// src/types/index.ts

export type EstadoFormulario =
  | "Recibido"
  | "Asignado"
  | "EnGestion"
  | "EnRevision"
  | "Aprobado"
  | "Rechazado"
  | "Devuelto";

export type RolUsuario = "Administrador" | "Analista" | "Auditor";

export type TipoDevolucion = "AlAnalista" | "ARecepcion";

export type NivelPrioridad = "Baja" | "Media" | "Alta" | "Critica";

export interface Usuario {
  id: string;
  nombre: string;
  email: string;
  rol: RolUsuario;
  activo: boolean;
  fechaCreacion: string;
}

export interface Categoria {
  id: string;
  nombre: string;
  descripcion: string;
  slaHoras: number;
  activo: boolean;
}

export interface Formulario {
  id: string;
  numeroRadicado: string;
  titulo: string;
  descripcion: string;
  categoriaId: string;
  categoria: Categoria;
  solicitanteNombre: string;
  solicitanteEmail: string;
  datosAdicionales?: Record<string, string>;
  estado: EstadoFormulario;
  fechaCreacion: string;
  fechaLimite?: string;
  asignadoA?: Usuario;
}

export interface HistorialEstado {
  id: string;
  formularioId: string;
  estadoAnterior: EstadoFormulario;
  estadoNuevo: EstadoFormulario;
  motivo?: string;
  usuarioId: string;
  usuarioNombre: string;
  fecha: string;
}

export interface Devolucion {
  id: string;
  formularioId: string;
  tipo: TipoDevolucion;
  motivo: string;
  usuarioId: string;
  fecha: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  pageNumber: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}
```

---

## 🧪 Checklist para el Agente de IA

Antes de entregar cualquier vista, verificar:

- [ ] ¿Usa App Router de Next.js 14?
- [ ] ¿Usa TypeScript con tipos definidos?
- [ ] ¿Usa shadcn/ui para componentes base?
- [ ] ¿Usa Tailwind con las clases de estado correctas?
- [ ] ¿Usa react-hook-form + zod para formularios?
- [ ] ¿Maneja estados de carga (skeleton/spinner)?
- [ ] ¿Maneja estados vacíos (empty state)?
- [ ] ¿Maneja errores con toast y mensajes amigables?
- [ ] ¿Es responsive (mobile-first)?
- [ ] ¿Respeta el control de acceso por rol?
- [ ] ¿Usa el cliente API configurado (axios)?
- [ ] ¿Las fechas están en formato colombiano (es-CO)?
- [ ] ¿Los colores de estado siguen la paleta definida?
- [ ] ¿No hay código duplicado (DRY)?
- [ ] ¿Los imports usan los aliases `@/*`?

---

## 🚀 Prompts Sugeridos para el Agente

### Para crear una página nueva

```
Crea la página [RUTA] para el proyecto FormFlow siguiendo estos requisitos:
- Ruta: /dashboard
- Rol: Todos los autenticados
- Datos: GET /api/dashboard/sla
- Componentes: Cards de estadísticas, tabla de formularios en riesgo
- Responsive: Sí
- Estados: Loading skeleton, empty state, error boundary

Sigue los estándares del documento FormFlow Frontend AI Agent Development Standards.
```

### Para crear un componente

```
Crea el componente [NOMBRE] para FormFlow:
- Props: [listar props con tipos]
- Funcionalidad: [describir]
- Debe usar shadcn/ui, ser responsive y manejar estados de carga/error
- Ubicación: src/components/[carpeta]/
```

### Para crear un formulario

```
Crea el formulario [NOMBRE] para FormFlow:
- Campos: [listar campos con validaciones]
- Schema Zod: [reglas de validación]
- Submit: POST/PUT [endpoint]
- Debe mostrar toast de éxito/error y resetear al enviar
```

---

## 📎 Referencias

- [Plan de Trabajo FormFlow](FormFlow_PlanDeTrabajo_v1.docx)
- [shadcn/ui Components](https://ui.shadcn.com/docs/components)
- [Next.js App Router](https://nextjs.org/docs/app)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [React Hook Form](https://react-hook-form.com/)
- [Zod](https://zod.dev/)

---

_Documento generado para estandarizar la creación de vistas en el proyecto FormFlow._
_Última actualización: 2026-05-27_
