/**
 * Usuario Service
 * Maneja todas las llamadas a API para usuarios (Solo Admin)
 */

import api from "@/lib/api";
import { ROUTES } from "@/lib/constants";
import { PaginatedResponse, User } from "@/types";

class UsuarioService {
  /**
   * Obtener todos los usuarios con paginación (Solo Admin)
   */
  async getUsuarios(page: number = 1, pageSize: number = 10) {
    try {
      const response = await api.get<PaginatedResponse<User>>(
        ROUTES.API.USUARIOS,
        {
          params: { page, pageSize },
        },
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Obtener un usuario por ID (Solo Admin)
   */
  async getUsuarioById(id: string) {
    try {
      const response = await api.get<User>(`${ROUTES.API.USUARIOS}/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Crear un nuevo usuario (Solo Admin)
   */
  async createUsuario(data: {
    email: string;
    nombre: string;
    apellido: string;
    role: string;
  }) {
    try {
      const response = await api.post<User>(ROUTES.API.USUARIOS, data);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Actualizar un usuario (Solo Admin)
   */
  async updateUsuario(id: string, data: Partial<User>) {
    try {
      const response = await api.put<User>(
        `${ROUTES.API.USUARIOS}/${id}`,
        data,
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Cambiar el estado activo/inactivo de un usuario (Solo Admin)
   */
  async changeUsuarioStatus(id: string, activo: boolean) {
    try {
      const response = await api.patch<User>(
        `${ROUTES.API.USUARIOS}/${id}/status`,
        { activo },
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Eliminar un usuario (Solo Admin)
   */
  async deleteUsuario(id: string) {
    try {
      await api.delete(`${ROUTES.API.USUARIOS}/${id}`);
    } catch (error) {
      throw error;
    }
  }
}

// eslint-disable-next-line import/no-anonymous-default-export
export default new UsuarioService();
