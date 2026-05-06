import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { AuthState } from "../../../types/auth.state";

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      refreshToken: null,
      userId: null,
      role: null,
      isAuthenticated: false,

      setTokens: (accessToken, refreshToken) =>
        set({ accessToken, refreshToken }),

      setAuth: (userId, role, accessToken, refreshToken) =>
        set({ userId, role, accessToken, refreshToken, isAuthenticated: true }),

      clearAuth: () =>
        set({
          accessToken: null,
          refreshToken: null,
          userId: null,
          role: null,
          isAuthenticated: false,
        }),
    }),
    {
      name: "lhq-auth",
      storage: createJSONStorage(() => localStorage),
      // Only persist refresh token and user identity — NOT the access token
      // Access token is short-lived; re-fetch on app load via refresh flow
      partialize: (state) => ({
        refreshToken: state.refreshToken,
        userId: state.userId,
        role: state.role,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
);
