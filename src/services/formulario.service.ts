/**
 * Formulario Service
 * Maneja todas las llamadas a API para operaciones de formularios
 */

import api from "@/lib/api";
import { ROUTES } from "@/lib/constants";
import {
  CreateFormularioDTO,
  Formulario,
  PaginatedResponse,
  UpdateFormularioDTO,
} from "@/types";

class FormularioService {
  /**
   * Obtener todos los formularios con paginación
   */
  async getFormularios(page: number = 1, pageSize: number = 10) {
    try {
      const response = await api.get<PaginatedResponse<Formulario>>(
        ROUTES.API.FORMULARIOS,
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
   * Obtener un formulario por ID
   */
  async getFormularioById(id: string) {
    try {
      const response = await api.get<Formulario>(
        `${ROUTES.API.FORMULARIOS}/${id}`,
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Crear un nuevo formulario
   * @param data Datos del formulario a crear
   */
  async createFormulario(data: CreateFormularioDTO) {
    try {
      const response = await api.post<Formulario>(ROUTES.API.FORMULARIOS, data);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Actualizar un formulario existente
   */
  async updateFormulario(id: string, data: UpdateFormularioDTO) {
    try {
      const response = await api.put<Formulario>(
        `${ROUTES.API.FORMULARIOS}/${id}`,
        data,
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Cambiar el estado de un formulario
   */
  async changeFormularioStatus(id: string, estado: string) {
    try {
      const response = await api.patch<Formulario>(
        `${ROUTES.API.FORMULARIOS}/${id}/estado`,
        { estado },
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Asignar un formulario a un usuario
   */
  async asignFormulario(id: string, usuarioId: string) {
    try {
      const response = await api.patch<Formulario>(
        `${ROUTES.API.FORMULARIOS}/${id}/asignar`,
        { usuarioId },
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Devolver un formulario
   */
  async devolverFormulario(id: string, razon: string) {
    try {
      const response = await api.patch<Formulario>(
        `${ROUTES.API.FORMULARIOS}/${id}/devolver`,
        { razon },
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Eliminar un formulario
   */
  async deleteFormulario(id: string) {
    try {
      await api.delete(`${ROUTES.API.FORMULARIOS}/${id}`);
    } catch (error) {
      throw error;
    }
  }
}

// eslint-disable-next-line import/no-anonymous-default-export
export default new FormularioService();
