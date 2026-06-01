/**
 * useUsuarios Hook
 * Gestión de usuarios (Solo Admin)
 */
/* eslint-disable @typescript-eslint/no-explicit-any */

"use client";

import { MESSAGES, PAGINATION } from "@/lib/constants";
import usuarioService from "@/services/usuario.service";
import { PaginatedResponse, User } from "@/types";
import { useCallback, useEffect, useState } from "react";

interface UseUsuariosOptions {
  autoFetch?: boolean;
  page?: number;
  pageSize?: number;
}

export function useUsuarios(options: UseUsuariosOptions = {}) {
  const {
    autoFetch = true,
    page = PAGINATION.DEFAULT_PAGE,
    pageSize = PAGINATION.DEFAULT_PAGE_SIZE,
  } = options;

  const [data, setData] = useState<PaginatedResponse<User> | null>(null);
  const [isLoading, setIsLoading] = useState(autoFetch);
  const [error, setError] = useState<string | null>(null);

  /**
   * Obtener todos los usuarios
   */
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const fetchUsuarios = useCallback(async (p = page, ps = pageSize) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await usuarioService.getUsuarios(p, ps);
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
   * Obtener un usuario específico
   */
  const getUsuarioById = useCallback(async (id: string) => {
    try {
      return await usuarioService.getUsuarioById(id);
    } catch (err: any) {
      throw err;
    }
  }, []);

  /**
   * Crear un nuevo usuario
   */
  const createUsuario = useCallback(
    async (usuarioData: {
      email: string;
      nombre: string;
      apellido: string;
      role: string;
    }) => {
      try {
        const nuevoUsuario = await usuarioService.createUsuario(usuarioData);
        if (data) {
          setData({
            ...data,
            items: [...data.items, nuevoUsuario],
            total: data.total + 1,
          });
        }
        return nuevoUsuario;
      } catch (err: any) {
        throw err;
      }
    },
    [data],
  );

  /**
   * Actualizar un usuario
   */
  const updateUsuario = useCallback(
    async (id: string, usuarioData: Partial<User>) => {
      try {
        const usuarioActualizado = await usuarioService.updateUsuario(
          id,
          usuarioData,
        );
        if (data) {
          setData({
            ...data,
            items: data.items.map((u) =>
              u.id === id ? usuarioActualizado : u,
            ),
          });
        }
        return usuarioActualizado;
      } catch (err: any) {
        throw err;
      }
    },
    [data],
  );

  /**
   * Cambiar estado del usuario
   */
  const changeStatus = useCallback(
    async (id: string, activo: boolean) => {
      try {
        const usuarioActualizado = await usuarioService.changeUsuarioStatus(
          id,
          activo,
        );
        if (data) {
          setData({
            ...data,
            items: data.items.map((u) =>
              u.id === id ? usuarioActualizado : u,
            ),
          });
        }
        return usuarioActualizado;
      } catch (err: any) {
        throw err;
      }
    },
    [data],
  );

  /**
   * Eliminar un usuario
   */
  const deleteUsuario = useCallback(
    async (id: string) => {
      try {
        await usuarioService.deleteUsuario(id);
        if (data) {
          setData({
            ...data,
            items: data.items.filter((u) => u.id !== id),
            total: data.total - 1,
          });
        }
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
    fetchUsuarios(page, pageSize);
  }, [fetchUsuarios, page, pageSize]);

  // Fetch automático al montar
  useEffect(() => {
    if (autoFetch) {
      fetchUsuarios();
    }
  }, [autoFetch, fetchUsuarios]);

  return {
    data: data?.items || [],
    total: data?.total || 0,
    page: data?.page || page,
    pageSize: data?.pageSize || pageSize,
    totalPages: data?.totalPages || 0,
    isLoading,
    error,
    fetchUsuarios,
    getUsuarioById,
    createUsuario,
    updateUsuario,
    changeStatus,
    deleteUsuario,
    refetch,
  };
}
