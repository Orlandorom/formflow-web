/**
 * useFormularios Hook
 * Gestión de formularios con caché y actualización automática
 */
/* eslint-disable @typescript-eslint/no-explicit-any */

"use client";

import { MESSAGES, PAGINATION } from "@/lib/constants";
import formularioService from "@/services/formulario.service";
import { CreateFormularioDTO, Formulario, PaginatedResponse } from "@/types";
import { useCallback, useEffect, useState } from "react";

interface UseFormulariosOptions {
  autoFetch?: boolean;
  page?: number;
  pageSize?: number;
}

export function useFormularios(options: UseFormulariosOptions = {}) {
  const {
    autoFetch = true,
    page = PAGINATION.DEFAULT_PAGE,
    pageSize = PAGINATION.DEFAULT_PAGE_SIZE,
  } = options;

  const [data, setData] = useState<PaginatedResponse<Formulario> | null>(null);
  const [isLoading, setIsLoading] = useState(autoFetch);
  const [error, setError] = useState<string | null>(null);

  /**
   * Obtener formularios
   */
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const fetchFormularios = useCallback(async (p = page, ps = pageSize) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await formularioService.getFormularios(p, ps);
      setData(response);
    } catch (err: any) {
      const errorMsg = err.response?.data?.message || MESSAGES.FORM.FETCH_ERROR;
      setError(errorMsg);
      setData(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Obtener un formulario específico
   */
  const getFormularioById = useCallback(async (id: string) => {
    try {
      return await formularioService.getFormularioById(id);
    } catch (err: any) {
      throw err;
    }
  }, []);

  /**
   * Crear un nuevo formulario
   */
  const createFormulario = useCallback(
    async (formularioData: CreateFormularioDTO) => {
      try {
        const nuevoFormulario =
          await formularioService.createFormulario(formularioData);
        // Actualizar la lista
        await fetchFormularios();
        return nuevoFormulario;
      } catch (err: any) {
        throw err;
      }
    },
    [fetchFormularios],
  );

  /**
   * Cambiar estado del formulario
   */
  const changeStatus = useCallback(
    async (id: string, estado: string) => {
      try {
        const formularioActualizado =
          await formularioService.changeFormularioStatus(id, estado);
        // Actualizar en la lista local
        if (data) {
          setData({
            ...data,
            items: data.items.map((f) =>
              f.id === id ? formularioActualizado : f,
            ),
          });
        }
        return formularioActualizado;
      } catch (err: any) {
        throw err;
      }
    },
    [data],
  );

  /**
   * Asignar formulario a usuario
   */
  const assignFormulario = useCallback(
    async (id: string, usuarioId: string) => {
      try {
        const formularioActualizado = await formularioService.asignFormulario(
          id,
          usuarioId,
        );
        if (data) {
          setData({
            ...data,
            items: data.items.map((f) =>
              f.id === id ? formularioActualizado : f,
            ),
          });
        }
        return formularioActualizado;
      } catch (err: any) {
        throw err;
      }
    },
    [data],
  );

  /**
   * Devolver formulario
   */
  const devolverFormulario = useCallback(
    async (id: string, razon: string) => {
      try {
        const formularioActualizado =
          await formularioService.devolverFormulario(id, razon);
        if (data) {
          setData({
            ...data,
            items: data.items.map((f) =>
              f.id === id ? formularioActualizado : f,
            ),
          });
        }
        return formularioActualizado;
      } catch (err: any) {
        throw err;
      }
    },
    [data],
  );

  /**
   * Eliminar formulario
   */
  const deleteFormulario = useCallback(
    async (id: string) => {
      try {
        await formularioService.deleteFormulario(id);
        // Actualizar la lista
        await fetchFormularios();
      } catch (err: any) {
        throw err;
      }
    },
    [fetchFormularios],
  );

  /**
   * Refrescar datos
   */
  const refetch = useCallback(() => {
    fetchFormularios(page, pageSize);
  }, [fetchFormularios, page, pageSize]);

  // Fetch automático al montar
  useEffect(() => {
    if (autoFetch) {
      fetchFormularios();
    }
  }, [autoFetch, fetchFormularios]);

  return {
    data: data?.items || [],
    total: data?.total || 0,
    page: data?.page || page,
    pageSize: data?.pageSize || pageSize,
    totalPages: data?.totalPages || 0,
    isLoading,
    error,
    fetchFormularios,
    getFormularioById,
    createFormulario,
    changeStatus,
    assignFormulario,
    devolverFormulario,
    deleteFormulario,
    refetch,
  };
}
