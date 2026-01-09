import { api } from "./apiClient";
export {
  setAuthToken,
  getAuthToken,
  clearAuthToken,
  setAuthUser,
  getAuthUser,
  clearAuthUser,
} from "./authStorage";

export type SignupPayload = {
  username: string;
  password: string;
  confirmPassword: string;
};

export type SignupResponse = {
  success: boolean;
  message?: string;
};

export async function signup(payload: SignupPayload): Promise<SignupResponse> {
  const { data } = await api.post<SignupResponse>("/api/auth/signup", payload);
  return data;
}

export type LoginPayload = {
  username: string;
  password: string;
};

export type LoginResponse = {
  status?: number; // optional: backend may include status
  data?: {
    message: string;
    user?: { id: number | string; username: string };
    token?: string;
  };
  // For simpler callers, also allow flat shape
  success?: boolean;
  message?: string;
  token?: string;
  user?: { id: number | string; username: string };
};

export async function login(payload: LoginPayload): Promise<LoginResponse> {
  const { data } = await api.post<LoginResponse>("/api/auth/login", payload);
  return data;
}
