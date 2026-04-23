import { ApiResponse, User, Product, Payment, SignupRequest, LoginRequest } from "./types";

const PROXY = "/api/proxy";
const REQUEST_TIMEOUT = 15_000;

class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

async function request<T>(endpoint: string, options?: RequestInit): Promise<ApiResponse<T>> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);

  try {
    const res = await fetch(`${PROXY}${endpoint}`, {
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      ...options,
    });

    if (!res.ok) {
      const error = await res.json().catch(() => ({ message: "Request failed" }));
      throw new ApiError(error.message || `HTTP ${res.status}`, res.status);
    }

    return res.json();
  } catch (err) {
    if (err instanceof ApiError) throw err;
    if (err instanceof DOMException && err.name === "AbortError") {
      throw new ApiError("Request timed out. Please try again.", 408);
    }
    throw new ApiError("Network error. Please check your connection.", 0);
  } finally {
    clearTimeout(timeout);
  }
}

async function requestDirect<T>(endpoint: string): Promise<T> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);

  try {
    const res = await fetch(`${PROXY}${endpoint}`, {
      signal: controller.signal,
    });

    if (!res.ok) {
      const error = await res.json().catch(() => ({ message: "Request failed" }));
      throw new ApiError(error.message || `HTTP ${res.status}`, res.status);
    }

    return res.json();
  } catch (err) {
    if (err instanceof ApiError) throw err;
    if (err instanceof DOMException && err.name === "AbortError") {
      throw new ApiError("Request timed out. Please try again.", 408);
    }
    throw new ApiError("Network error. Please check your connection.", 0);
  } finally {
    clearTimeout(timeout);
  }
}

export { ApiError };

export const api = {
  auth: {
    signup: (data: SignupRequest) =>
      request<User>("/api/auth/signup", { method: "POST", body: JSON.stringify(data) }),
    login: (data: LoginRequest) =>
      request<User>("/api/auth/login", { method: "POST", body: JSON.stringify(data) }),
  },
  products: {
    getAll: () => requestDirect<Product[]>("/public/api/v1/products"),
    getById: (id: string) => requestDirect<Product>(`/public/api/v1/products/${encodeURIComponent(id)}`),
  },
  users: {
    getById: (id: number) => request<User>(`/api/users/${encodeURIComponent(id)}`),
    update: (id: number, data: { name: string; email: string }) =>
      request<User>(`/api/users/${encodeURIComponent(id)}`, { method: "PUT", body: JSON.stringify(data) }),
    changePassword: (id: number, data: { oldPassword: string; newPassword: string }) =>
      request<void>(`/api/users/${encodeURIComponent(id)}/password`, { method: "PUT", body: JSON.stringify(data) }),
  },
  payments: {
    upload: async (file: File, productId: string, userId: number, note?: string): Promise<ApiResponse<Payment>> => {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("productId", productId);
      formData.append("userId", String(userId));
      if (note) formData.append("note", note);

      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 30_000);
      try {
        const res = await fetch(`${PROXY}/api/payments`, {
          method: "POST",
          signal: controller.signal,
          body: formData,
        });
        if (!res.ok) {
          const error = await res.json().catch(() => ({ message: "Upload failed" }));
          throw new ApiError(error.message || `HTTP ${res.status}`, res.status);
        }
        return res.json();
      } catch (err) {
        if (err instanceof ApiError) throw err;
        if (err instanceof DOMException && err.name === "AbortError") {
          throw new ApiError("Upload timed out. Please try again.", 408);
        }
        throw new ApiError("Network error. Please check your connection.", 0);
      } finally {
        clearTimeout(timeout);
      }
    },
    getMy: (userId: number) =>
      request<Payment[]>(`/api/payments/my/${encodeURIComponent(userId)}`),
    getAll: () => request<Payment[]>("/api/payments"),
    updateStatus: (id: string, status: string, adminNote?: string) =>
      request<Payment>(`/api/payments/${encodeURIComponent(id)}/status`, {
        method: "PUT",
        body: JSON.stringify({ status, adminNote }),
      }),
    getFileUrl: (id: string) => `${PROXY}/api/payments/${encodeURIComponent(id)}/file`,
  },
  contact: {
    submit: (data: { email: string; message: string; website?: string }) =>
      request<void>("/api/contact", { method: "POST", body: JSON.stringify(data) }),
  },
};
