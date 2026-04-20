export interface ApiResponse<T> {
  status: number;
  message: string;
  data: T;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: "USER" | "ADMIN";
  active: boolean;
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  pageLink: string;
  loginUsername: string;
  loginPassword: string;
  amount: number;
  currency: string;
  otherDetails: string;
}

export interface SignupRequest {
  name: string;
  email: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}
