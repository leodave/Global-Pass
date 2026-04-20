import { ApiResponse, User, Product, SignupRequest, LoginRequest } from "./types";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

async function request<T>(endpoint: string, options?: RequestInit): Promise<ApiResponse<T>> {
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: "Request failed" }));
    throw new Error(error.message || `HTTP ${res.status}`);
  }
  return res.json();
}

export const api = {
  auth: {
    signup: (data: SignupRequest) =>
      request<User>("/api/auth/signup", { method: "POST", body: JSON.stringify(data) }),
    login: (data: LoginRequest) =>
      request<User>("/api/auth/login", { method: "POST", body: JSON.stringify(data) }),
  },
  products: {
    getAll: () => request<Product[]>("/public/api/v1/products"),
    getById: (id: string) => request<Product>(`/public/api/v1/products/${id}`),
  },
  users: {
    getById: (id: number) => request<User>(`/api/users/${id}`),
    update: (id: number, data: { name: string; email: string }) =>
      request<User>(`/api/users/${id}`, { method: "PUT", body: JSON.stringify(data) }),
    changePassword: (id: number, data: { currentPassword: string; newPassword: string }) =>
      request<void>(`/api/users/${id}/password`, { method: "PUT", body: JSON.stringify(data) }),
  },
};
