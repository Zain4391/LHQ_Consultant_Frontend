import { apiClient } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { AuthResponse } from "../../../types/auth.types";
import type {
  LoginFormData,
  RegisterFormData,
  ForgotPasswordFormData,
} from "../schemas/auth.schemas";

export const authService = {
  register: async (data: RegisterFormData): Promise<AuthResponse> => {
    const res = await apiClient.post<AuthResponse>(
      ENDPOINTS.auth.register,
      data,
    );
    return res.data;
  },

  login: async (data: LoginFormData): Promise<AuthResponse> => {
    const res = await apiClient.post<AuthResponse>(ENDPOINTS.auth.login, data);
    return res.data;
  },

  logout: async (refreshToken: string): Promise<void> => {
    await apiClient.post(ENDPOINTS.auth.logout, { refreshToken });
  },

  forgotPassword: async (data: ForgotPasswordFormData): Promise<void> => {
    await apiClient.post(ENDPOINTS.auth.forgotPassword, data);
  },
};
