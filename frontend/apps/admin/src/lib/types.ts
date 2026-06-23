export interface User {
    id: string;
    first_name: string;
    last_name: string;
    email: string;
    mobile_no: string;
    onboarding_status: string;
    email_verified_at: string | null;
    is_active: boolean;
    created_at: string;
}

export interface AuthResponse {
    message: string;
    token?: string;
    login_log_id?: string;
    requires_otp?: boolean;
    requires_verification?: boolean;
    user: User;
}

export interface LoginLog {
    id: string;
    login_at: string;
    logout_at: string | null;
    login_ip: string;
    logout_ip: string | null;
    user_agent: string;
}

export interface Device {
    id: string;
    name: string;
    agent: string;
    browser: string;
    ip: string;
    is_current: boolean;
    last_active_at: string;
}
