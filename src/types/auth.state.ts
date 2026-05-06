import type { Role } from "./auth.types";

export interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  userId: string | null;
  role: Role | null;
  isAuthenticated: boolean;

  setTokens: (accessToken: string, refreshToken: string) => void;
  setAuth: (
    userId: string,
    role: Role,
    accessToken: string,
    refreshToken: string,
  ) => void;
  clearAuth: () => void;
}
