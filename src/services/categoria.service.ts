/**
 * Categoría Service
 * Maneja todas las llamadas a API para categorías
 */

import api from "@/lib/api";
import { ROUTES } from "@/lib/constants";
import { Categoria } from "@/types";

class CategoriaService {
  /**
   * Obtener todas las categorías
   */
  async getCategorias() {
    try {
      const response = await api.get<Categoria[]>(ROUTES.API.CATEGORIAS);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Obtener una categoría por ID
   */
  async getCategoriaById(id: string) {
    try {
      const response = await api.get<Categoria>(
        `${ROUTES.API.CATEGORIAS}/${id}`,
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Crear una nueva categoría (Solo Admin)
   */
  async createCategoria(data: { nombre: string; descripcion?: string }) {
    try {
      const response = await api.post<Categoria>(ROUTES.API.CATEGORIAS, data);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Actualizar una categoría (Solo Admin)
   */
  async updateCategoria(id: string, data: Partial<Categoria>) {
    try {
      const response = await api.put<Categoria>(
        `${ROUTES.API.CATEGORIAS}/${id}`,
        data,
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Eliminar una categoría (Solo Admin)
   */
  async deleteCategoria(id: string) {
    try {
      await api.delete(`${ROUTES.API.CATEGORIAS}/${id}`);
    } catch (error) {
      throw error;
    }
  }
}

// eslint-disable-next-line import/no-anonymous-default-export
export default new CategoriaService();
