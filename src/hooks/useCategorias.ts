/**
 * useCategorias Hook
 * Gestión de categorías
 */
/* eslint-disable @typescript-eslint/no-explicit-any */

"use client";

import { MESSAGES } from "@/lib/constants";
import categoriaService from "@/services/categoria.service";
import { Categoria } from "@/types";
import { useCallback, useEffect, useState } from "react";

interface UseCategoriasOptions {
  autoFetch?: boolean;
}

export function useCategorias(options: UseCategoriasOptions = {}) {
  const { autoFetch = true } = options;

  const [data, setData] = useState<Categoria[]>([]);
  const [isLoading, setIsLoading] = useState(autoFetch);
  const [error, setError] = useState<string | null>(null);

  /**
   * Obtener todas las categorías
   */
  const fetchCategorias = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await categoriaService.getCategorias();
      setData(response);
    } catch (err: any) {
      const errorMsg = err.response?.data?.message || MESSAGES.FORM.FETCH_ERROR;
      setError(errorMsg);
      setData([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Obtener una categoría específica
   */
  const getCategoriaById = useCallback(async (id: string) => {
    try {
      return await categoriaService.getCategoriaById(id);
    } catch (err: any) {
      throw err;
    }
  }, []);

  /**
   * Crear una categoría
   */
  const createCategoria = useCallback(
    async (categoriaData: { nombre: string; descripcion?: string }) => {
      try {
        const nuevaCategoria =
          await categoriaService.createCategoria(categoriaData);
        setData([...data, nuevaCategoria]);
        return nuevaCategoria;
      } catch (err: any) {
        throw err;
      }
    },
    [data],
  );

  /**
   * Actualizar una categoría
   */
  const updateCategoria = useCallback(
    async (id: string, categoriaData: Partial<Categoria>) => {
      try {
        const categoriaActualizada = await categoriaService.updateCategoria(
          id,
          categoriaData,
        );
        setData(data.map((c) => (c.id === id ? categoriaActualizada : c)));
        return categoriaActualizada;
      } catch (err: any) {
        throw err;
      }
    },
    [data],
  );

  /**
   * Eliminar una categoría
   */
  const deleteCategoria = useCallback(
    async (id: string) => {
      try {
        await categoriaService.deleteCategoria(id);
        setData(data.filter((c) => c.id !== id));
      } catch (err: any) {
        throw err;
      }
    },
    [data],
  );

  /**
   * Refrescar datos
   */
  const refetch = useCallback(() => {
    fetchCategorias();
  }, [fetchCategorias]);

  // Fetch automático al montar
  useEffect(() => {
    if (autoFetch) {
      fetchCategorias();
    }
  }, [autoFetch, fetchCategorias]);

  return {
    data,
    isLoading,
    error,
    fetchCategorias,
    getCategoriaById,
    createCategoria,
    updateCategoria,
    deleteCategoria,
    refetch,
  };
}
