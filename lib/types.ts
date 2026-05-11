export interface ApiResponse<T> {
    status: number;
    message: string;
    data: T;
}

export interface User {
    id: number;
    name: string;
    email: string;
    role: 'USER' | 'ADMIN';
    active: boolean;
    emailVerified: boolean;
    createdAt: string;
}

export interface Booking {
    id: string;
    userId: number;
    name: string;
    description: string;
    pageLink: string;
    loginUsername: string;
    loginPassword: string;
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

export interface LoginResponse {
    token: string;
    user: User;
}

export interface Payment {
    id: string;
    userId: number;
    bookingId: string;
    // Payment details
    amount: number | null;
    currency: string | null;
    imageUrl: string | null;
    // paymentReference: string | null;  // future
    status: 'PENDING' | 'VERIFIED' | 'REJECTED';
    adminNote: string | null;
    createdAt: string;
    updatedAt: string;
}

export interface StatusUpdateRequest {
    status: 'PENDING' | 'VERIFIED' | 'REJECTED';
    adminNote?: string;
}

export function isValidEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function isValidPassword(password: string): { valid: boolean; message: string } {
    if (password.length < 8) {
        return { valid: false, message: 'Password must be at least 8 characters' };
    }
    if (!/[A-Z]/.test(password)) {
        return { valid: false, message: 'Password must contain an uppercase letter' };
    }
    if (!/[a-z]/.test(password)) {
        return { valid: false, message: 'Password must contain a lowercase letter' };
    }
    if (!/[0-9]/.test(password)) {
        return { valid: false, message: 'Password must contain a number' };
    }
    return { valid: true, message: '' };
}

export function sanitizeInput(input: string): string {
    return input.replace(/[<>]/g, '').trim();
}
