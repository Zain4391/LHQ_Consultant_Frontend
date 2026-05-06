import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { authService } from "../services/auth.service";
import { useAuthStore } from "../store/auth.store";
import type { AxiosError } from "axios";
import { redirectMap, type ErrorResponse } from "../../../types/auth.types";

export const useLogin = () => {
  const { setAuth } = useAuthStore();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: authService.login,
    onSuccess: (data) => {
      setAuth(data.userId, data.role, data.accessToken, data.refreshToken);
      navigate(redirectMap[data.role] ?? "/dashboard");
    },
    onError: (error: AxiosError<ErrorResponse>) => {
      console.error("Login failed: ", error.response?.data?.message);
    },
  });
};

export const useRegister = () => {
  const { setAuth } = useAuthStore();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: authService.register,
    onSuccess: (data) => {
      setAuth(data.userId, data.role, data.accessToken, data.refreshToken);
      navigate("/dashboard");
    },
  });
};

export const useLogout = () => {
  const { refreshToken, clearAuth } = useAuthStore();
  const qc = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: () => authService.logout(refreshToken ?? ""),
    onSettled: () => {
      // Always clear local state, even if the server call fails
      clearAuth();
      qc.clear();
      navigate("/login");
    },
  });
};

export const useForgotPassword = () => {
  return useMutation({
    mutationFn: authService.forgotPassword,
  });
};
