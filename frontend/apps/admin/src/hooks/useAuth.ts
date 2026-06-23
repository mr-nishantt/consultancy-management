import { create } from 'zustand';
import api from '../lib/api';
import type { User, AuthResponse, LoginInput, RegisterInput } from '../lib/types';

interface AuthState {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (data: LoginInput) => Promise<AuthResponse>;
    register: (data: RegisterInput) => Promise<AuthResponse>;
    logout: (loginLogId?: string) => Promise<void>;
    verifyOtp: (code: string) => Promise<void>;
    verifyEmail: (email: string, token: string) => Promise<void>;
    fetchProfile: () => Promise<void>;
    setUser: (user: User) => void;
}

export const useAuth = create<AuthState>((set, get) => ({
    user: null,
    token: localStorage.getItem('access_token'),
    isAuthenticated: !!localStorage.getItem('access_token'),
    isLoading: false,

    login: async (data) => {
        const response = await api.post<AuthResponse>('/auth/login', data);
        const { token, user } = response.data;

        if (token) {
            localStorage.setItem('access_token', token);
            set({ token, user, isAuthenticated: true });
        }

        return response.data;
    },

    register: async (data) => {
        const response = await api.post<AuthResponse>('/auth/register', data);

        return response.data;
    },

    logout: async (loginLogId) => {
        try {
            await api.post('/auth/logout', { login_log_id: loginLogId });
        } finally {
            localStorage.removeItem('access_token');
            set({ user: null, token: null, isAuthenticated: false });
        }
    },

    verifyOtp: async (code) => {
        await api.post('/auth/verify-otp', { code });
    },

    verifyEmail: async (email, token) => {
        await api.post('/auth/verify-email', { email, token });
    },

    fetchProfile: async () => {
        set({ isLoading: true });

        try {
            const response = await api.get<{ user: User }>('/auth/profile');

            set({ user: response.data.user, isLoading: false });
        } catch {
            set({ isLoading: false });
        }
    },

    setUser: (user) => set({ user }),
}));
