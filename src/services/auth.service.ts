/**
 * Autenticación Service
 * Maneja login, logout y gestión de sesión
 */

import api from "@/lib/api";
import { ROUTES } from "@/lib/constants";
import { AuthSession, LoginResponse } from "@/types";

class AuthService {
  /**
   * Login - Enviar credenciales
   */
  async login(email: string, password: string) {
    try {
      const response = await api.post<LoginResponse>(ROUTES.API.AUTH_LOGIN, {
        email,
        password,
      });

      // Guardar tokens en cookies vía API route
      if (response.data.accessToken) {
        await this.saveSession(response.data);
      }

      return response.data;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Guardar sesión en cookies HttpOnly
   */
  async saveSession(data: LoginResponse) {
    try {
      await api.post(ROUTES.API.AUTH_SESSION, {
        accessToken: data.accessToken,
        refreshToken: data.refreshToken,
      });
    } catch (error) {
      throw error;
    }
  }

  /**
   * Obtener sesión actual
   */
  async getSession() {
    try {
      const response = await api.get<AuthSession>(ROUTES.API.AUTH_SESSION);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Logout - Limpiar sesión
   */
  async logout() {
    try {
      await api.delete(ROUTES.API.AUTH_SESSION);
    } catch (error) {
      throw error;
    }
  }

  /**
   * Refresh token
   */
  async refreshToken() {
    try {
      const response = await api.post<LoginResponse>(
        `${ROUTES.API.AUTH_LOGIN}/refresh`,
      );
      if (response.data.accessToken) {
        await this.saveSession(response.data);
      }
      return response.data;
    } catch (error) {
      throw error;
    }
  }
}

// eslint-disable-next-line import/no-anonymous-default-export
export default new AuthService();
