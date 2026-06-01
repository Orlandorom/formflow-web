/**
 * Global Type Definitions
 * Interfaz centralizada para todo el proyecto FormFlow
 */

// ============== USUARIO ==============
export type UserRole = "Administrador" | "Analista" | "Auditor";

export interface User {
  id: string;
  email: string;
  nombre: string;
  apellido: string;
  role: UserRole;
  activo: boolean;
}

// ============== CATEGORÍA ==============
export interface Categoria {
  id: string;
  nombre: string;
  descripcion?: string;
  activa: boolean;
}

// ============== ESTADOS DEL FORMULARIO ==============
export type EstadoFormulario =
  | "Recibido"
  | "Asignado"
  | "EnGestion"
  | "EnRevision"
  | "Aprobado"
  | "Rechazado"
  | "Devuelto";

// ============== FORMULARIO ==============
export interface Formulario {
  id: string;
  numeroRadicado: string;
  titulo: string;
  descripcion: string;
  estado: EstadoFormulario;
  categoriaId: string;
  categoria?: Categoria;
  solicitanteNombre: string;
  solicitanteEmail: string;
  datosAdicionales?: Record<string, unknown>;
  fechaCreacion: string;
  fechaActualizacion: string;
  usuarioAsignadoId?: string;
  usuarioAsignado?: User;
}

// ============== DTO: DATA TRANSFER OBJECTS ==============

export interface CreateFormularioDTO {
  titulo: string;
  descripcion: string;
  categoriaId: string;
  solicitanteNombre: string;
  solicitanteEmail: string;
  datosAdicionales?: Record<string, string>;
}

export interface UpdateFormularioDTO extends Partial<CreateFormularioDTO> {
  estado?: EstadoFormulario;
  usuarioAsignadoId?: string;
}

// ============== RESPUESTAS DE API ==============

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: Record<string, string[]>;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// ============== RESPUESTA DE AUTENTICACIÓN ==============

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export interface AuthSession {
  user: User;
  isAuthenticated: boolean;
}
