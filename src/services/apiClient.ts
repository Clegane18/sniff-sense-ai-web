import axios, { AxiosError } from "axios";
import { getAuthToken } from "./authStorage";

export const apiBaseURL =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:9000";

export const api = axios.create({
  baseURL: apiBaseURL,
  headers: {
    Accept: "application/json",
  },
  timeout: 10000,
});

export type ApiError = {
  status: number;
  message: string;
  details?: unknown;
};

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    const apiError: ApiError = {
      status: error.response?.status ?? 0,
      message:
        (error.response?.data as any)?.message ??
        error.message ??
        "Unknown error",
      details: error.response?.data,
    };
    return Promise.reject(apiError);
  }
);

// Attach Authorization header for authenticated requests and handle FormData
api.interceptors.request.use((config) => {
  const token = getAuthToken();
  if (token) {
    config.headers = config.headers ?? {};
    (config.headers as any)["Authorization"] = `Bearer ${token}`;
  }
  // If sending FormData, let the browser set proper Content-Type with boundary
  if (config.data instanceof FormData) {
    if (config.headers && "Content-Type" in config.headers) {
      delete (config.headers as any)["Content-Type"];
    }
  } else {
    config.headers = config.headers ?? {};
    (config.headers as any)["Content-Type"] = "application/json";
  }
  return config;
});
