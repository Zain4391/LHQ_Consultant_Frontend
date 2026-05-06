export type Role = "USER" | "LAWYER" | "ADMIN";

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresIn: number;
  userId: string;
  role: Role;
}

export interface ErrorResponse {
  status: number;
  error: string;
  message: string;
  path: string;
  timestamp: string;
  fieldErrors?: Record<string, string>;
}

export const redirectMap: Record<string, string> = {
  ADMIN: "/admin/dashboard",
  LAWYER: "/lawyer/dashboard",
  USER: "/dashboard",
};
