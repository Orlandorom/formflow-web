/**
 * Constantes globales del proyecto
 * Estados, roles, y enumeraciones
 */

import { EstadoFormulario, UserRole } from "@/types";

// ============== ROLES ==============
export const ROLES: Record<string, UserRole> = {
  ADMIN: "Administrador",
  ANALISTA: "Analista",
  AUDITOR: "Auditor",
};

// ============== ESTADOS DEL FORMULARIO ==============
export const ESTADOS: Record<string, EstadoFormulario> = {
  RECIBIDO: "Recibido",
  ASIGNADO: "Asignado",
  EN_GESTION: "EnGestion",
  EN_REVISION: "EnRevision",
  APROBADO: "Aprobado",
  RECHAZADO: "Rechazado",
  DEVUELTO: "Devuelto",
};

// ============== COLORES POR ESTADO ==============
export const ESTADO_COLORS: Record<EstadoFormulario, string> = {
  Recibido: "bg-gray-500",
  Asignado: "bg-blue-500",
  EnGestion: "bg-amber-500",
  EnRevision: "bg-purple-500",
  Aprobado: "bg-green-500",
  Rechazado: "bg-red-500",
  Devuelto: "bg-orange-500",
};

export const ESTADO_TEXT_COLORS: Record<EstadoFormulario, string> = {
  Recibido: "text-gray-500",
  Asignado: "text-blue-500",
  EnGestion: "text-amber-500",
  EnRevision: "text-purple-500",
  Aprobado: "text-green-500",
  Rechazado: "text-red-500",
  Devuelto: "text-orange-500",
};

// ============== MENSAJES ==============
export const MESSAGES = {
  AUTH: {
    LOGIN_SUCCESS: "Sesión iniciada correctamente",
    LOGIN_ERROR: "Error en las credenciales",
    LOGOUT_SUCCESS: "Sesión cerrada",
    UNAUTHORIZED: "No autorizado",
    FORBIDDEN: "Acceso denegado",
  },
  FORM: {
    CREATE_SUCCESS: "Formulario creado exitosamente",
    CREATE_ERROR: "Error al crear el formulario",
    UPDATE_SUCCESS: "Formulario actualizado",
    UPDATE_ERROR: "Error al actualizar",
    DELETE_SUCCESS: "Formulario eliminado",
    DELETE_ERROR: "Error al eliminar",
    FETCH_ERROR: "Error al cargar los datos",
    SUBMIT_SUCCESS: "Formulario enviado correctamente",
    SUBMIT_ERROR: "Error al enviar el formulario",
  },
  VALIDATION: {
    REQUIRED: "Este campo es requerido",
    EMAIL_INVALID: "Correo electrónico inválido",
    MIN_LENGTH: "Mínimo de caracteres no alcanzado",
    MAX_LENGTH: "Máximo de caracteres excedido",
    INVALID_UUID: "Identificador inválido",
  },
};

// ============== RUTAS ==============
export const ROUTES = {
  PUBLIC: {
    HOME: "/",
    FORMULARIO: "/formulario",
    LOGIN: "/login",
  },
  AUTH: {
    DASHBOARD: "/dashboard",
    FORMULARIOS: "/formularios",
    FORMULARIOS_NUEVO: "/formularios/nuevo",
    MIS_FORMULARIOS: "/mis-formularios",
    USUARIOS: "/usuarios",
    CATEGORIAS: "/categorias",
    REPORTES: "/reportes",
  },
  API: {
    AUTH_LOGIN: "/api/auth/login",
    AUTH_SESSION: "/api/auth/session",
    AUTH_LOGOUT: "/api/auth/logout",
    FORMULARIOS: "/api/Formularios",
    CATEGORIAS: "/api/Categorias",
    USUARIOS: "/api/Usuarios",
  },
};

// ============== PAGINACIÓN ==============
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_PAGE_SIZE: 10,
  MAX_PAGE_SIZE: 100,
};

// ============== API ==============
export const API_CONFIG = {
  BASE_URL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5158",
  TIMEOUT: 30000,
};
