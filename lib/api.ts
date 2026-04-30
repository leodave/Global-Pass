import { ApiResponse, User, Booking, Payment, SignupRequest, LoginRequest, LoginResponse } from "./types";

const PROXY = "/api/proxy";
const REQUEST_TIMEOUT = 15_000;
const TOKEN_KEY = "gp_token";

class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

function getAuthHeaders(): Record<string, string> {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  const token = typeof window !== "undefined" ? localStorage.getItem(TOKEN_KEY) : null;
  if (token) headers["Authorization"] = `Bearer ${token}`;
  return headers;
}

async function request<T>(endpoint: string, options?: RequestInit): Promise<ApiResponse<T>> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);

  try {
    const res = await fetch(`${PROXY}${endpoint}`, {
      headers: getAuthHeaders(),
      signal: controller.signal,
      ...options,
    });

    if (res.status === 401) {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem("gp_user");
      localStorage.removeItem("gp_session_at");
      window.location.href = "/login";
      throw new ApiError("Session expired. Please log in again.", 401);
    }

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
      request<LoginResponse>("/public/api/auth/signup", { method: "POST", body: JSON.stringify(data) }),
    login: (data: LoginRequest) =>
      request<LoginResponse>("/public/api/auth/login", { method: "POST", body: JSON.stringify(data) }),
    forgotPassword: (email: string) =>
      request<void>("/public/api/auth/forgot-password", { method: "POST", body: JSON.stringify({ email }) }),
    resetPassword: (token: string, newPassword: string) =>
      request<void>("/public/api/auth/reset-password", { method: "POST", body: JSON.stringify({ token, newPassword }) }),
  },
  bookings: {
    getAll: () => request<any[]>("/api/bookings"),
    getByUser: (userId: number) => request<Booking[]>(`/public/api/v1/users/${userId}/bookings`),
    getById: (userId: number, id: string) => request<Booking>(`/public/api/v1/users/${userId}/bookings/${id}`),
    create: (userId: number, data: { name: string; description?: string; pageLink: string; loginUsername: string; loginPassword: string; amount: number; currency: string; otherDetails?: string }) =>
      request<Booking>(`/public/api/v1/users/${userId}/bookings`, { method: "POST", body: JSON.stringify(data) }),
    update: (userId: number, id: string, data: { name: string; description?: string; pageLink: string; loginUsername: string; loginPassword: string; amount: number; currency: string; otherDetails?: string }) =>
      request<Booking>(`/public/api/v1/users/${userId}/bookings/${id}`, { method: "PUT", body: JSON.stringify(data) }),
    delete: (userId: number, id: string) =>
      request<void>(`/public/api/v1/users/${userId}/bookings/${id}`, { method: "DELETE" }),
  },
  users: {
    getById: (id: number) => request<User>(`/api/users/${encodeURIComponent(id)}`),
    update: (id: number, data: { name: string; email: string }) =>
      request<User>(`/api/users/${encodeURIComponent(id)}`, { method: "PUT", body: JSON.stringify(data) }),
    changePassword: (id: number, data: { oldPassword: string; newPassword: string }) =>
      request<void>(`/api/users/${encodeURIComponent(id)}/password`, { method: "PUT", body: JSON.stringify(data) }),
    deleteAccount: (id: number) =>
      request<void>(`/api/users/${encodeURIComponent(id)}`, { method: "DELETE" }),
    getAll: () => request<User[]>("/api/users"),
  },
  payments: {
    upload: async (file: File, bookingId: string, userId: number, note?: string, amount?: number): Promise<ApiResponse<Payment>> => {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("bookingId", bookingId);
      formData.append("userId", String(userId));
      if (note) formData.append("note", note);
      if (amount) formData.append("amount", String(amount));

      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 30_000);
      try {
        const token = typeof window !== "undefined" ? localStorage.getItem(TOKEN_KEY) : null;
        const headers: Record<string, string> = {};
        if (token) headers["Authorization"] = `Bearer ${token}`;

        const res = await fetch(`${PROXY}/api/payments`, {
          method: "POST",
          signal: controller.signal,
          headers,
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
    cancel: (id: string) =>
      request<void>(`/api/payments/${encodeURIComponent(id)}`, { method: "DELETE" }),
  },

};
