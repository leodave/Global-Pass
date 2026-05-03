import { ApiResponse, User, Booking, Payment, SignupRequest, LoginRequest, LoginResponse, CreatePaymentRequest, StatusUpdateRequest } from "./types";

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

    if (!res.ok) {
      // Only auto-logout on 401 from protected endpoints (not auth endpoints)
      if (res.status === 401 && !endpoint.startsWith("/public/")) {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem("gp_user");
        localStorage.removeItem("gp_session_at");
        window.location.href = "/login";
        throw new ApiError("Session expired. Please log in again.", 401);
      }
      // For 403, don't logout — just show the error
      const error = await res.json().catch(() => ({ message: `Request failed with status ${res.status}` }));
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

// ─── Auth ── POST public/api/auth/* ───────────────────────────────
export const authApi = {
  signup: (data: SignupRequest) =>
    request<LoginResponse>("/public/api/auth/signup", { method: "POST", body: JSON.stringify(data) }),
  login: (data: LoginRequest) =>
    request<LoginResponse>("/public/api/auth/login", { method: "POST", body: JSON.stringify(data) }),
  forgotPassword: (email: string) =>
    request<void>("/public/api/auth/forgot-password", { method: "POST", body: JSON.stringify({ email }) }),
  resetPassword: (token: string, newPassword: string) =>
    request<void>("/public/api/auth/reset-password", { method: "POST", body: JSON.stringify({ token, newPassword }) }),
};

// ─── Users ── /api/users/* ────────────────────────────────────────
export const usersApi = {
  getById: (id: number) => request<User>(`/api/users/${id}`),
  update: (id: number, data: { name: string; email: string }) =>
    request<User>(`/api/users/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  changePassword: (id: number, data: { oldPassword: string; newPassword: string }) =>
    request<void>(`/api/users/${id}/password`, { method: "PUT", body: JSON.stringify(data) }),
  deleteAccount: (id: number) =>
    request<void>(`/api/users/${id}`, { method: "DELETE" }),
  // Admin only
  getAll: () => request<User[]>("/api/users"),
};

// ─── Bookings ── /api/v1/users/{userId}/bookings/* + /api/bookings ─
export const bookingsApi = {
  getByUser: (userId: number) => request<Booking[]>(`/api/v1/users/${userId}/bookings`),
  getById: (userId: number, id: string) => request<Booking>(`/api/v1/users/${userId}/bookings/${id}`),
  create: (userId: number, data: { name: string; description?: string; pageLink: string; loginUsername: string; loginPassword: string; otherDetails?: string }) =>
    request<Booking>(`/api/v1/users/${userId}/bookings`, { method: "POST", body: JSON.stringify(data) }),
  update: (userId: number, id: string, data: { name: string; description?: string; pageLink: string; loginUsername: string; loginPassword: string; otherDetails?: string }) =>
    request<Booking>(`/api/v1/users/${userId}/bookings/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  delete: (userId: number, id: string) =>
    request<void>(`/api/v1/users/${userId}/bookings/${id}`, { method: "DELETE" }),
  // Admin only
  getAll: () => request<Booking[]>("/api/bookings"),
};

// ─── Payments ── /api/payments/* ──────────────────────────────────
export const paymentsApi = {
  create: (data: CreatePaymentRequest) =>
    request<Payment>("/api/payments", { method: "POST", body: JSON.stringify(data) }),
  getMy: () => request<Payment[]>("/api/payments/my"),
  getById: (id: string) => request<Payment>(`/api/payments/${id}`),
  cancel: (id: string) => request<void>(`/api/payments/${id}`, { method: "DELETE" }),
  // Admin only
  getAll: () => request<Payment[]>("/api/payments"),
  updateStatus: (id: string, data: StatusUpdateRequest) =>
    request<Payment>(`/api/payments/${id}/status`, { method: "PUT", body: JSON.stringify(data) }),
};

// Backward-compatible grouped export
export const api = {
  auth: authApi,
  users: usersApi,
  bookings: bookingsApi,
  payments: paymentsApi,
};
