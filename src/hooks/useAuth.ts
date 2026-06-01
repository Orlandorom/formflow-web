/**
 * useAuth Hook
 * Gestión centralizada de autenticación y usuario
 */
/* eslint-disable @typescript-eslint/no-explicit-any */

"use client";

import { MESSAGES, ROUTES } from "@/lib/constants";
import authService from "@/services/auth.service";
import { User } from "@/types";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  // Verificar autenticación al montar
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const session = await authService.getSession();
        if (session?.user) {
          setUser(session.user);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error desconocido");
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  /**
   * Login del usuario
   */
  const login = async (email: string, password: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await authService.login(email, password);
      setUser(response.user);
      router.push(ROUTES.AUTH.DASHBOARD);
      return response;
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      setError(error?.response?.data?.message || MESSAGES.AUTH.LOGIN_ERROR);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Logout del usuario
   */
  const logout = async () => {
    try {
      await authService.logout();
      setUser(null);
      router.push(ROUTES.PUBLIC.HOME);
    } catch (err: unknown) {
      const error = err as { message?: string };
      setError(error?.message || "Error al cerrar sesión");
      throw err;
    }
  };

  /**
   * Verificar si el usuario tiene un rol específico
   */
  const hasRole = (role: string | string[]): boolean => {
    if (!user) return false;
    const roles = Array.isArray(role) ? role : [role];
    return roles.includes(user.role);
  };

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
    error,
    login,
    logout,
    hasRole,
  };
}
