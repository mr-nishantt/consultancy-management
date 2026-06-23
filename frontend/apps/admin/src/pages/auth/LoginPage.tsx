import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { useAuth } from '../../hooks/useAuth';
import { loginSchema } from '../../lib/auth-schema';

export function LoginPage() {
    const navigate = useNavigate();
    const login = useAuth((s) => s.login);
    const [form, setForm] = useState({ email: '', password: '' });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [serverError, setServerError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setErrors({});
        setServerError('');

        const parsed = loginSchema.safeParse({
            ...form,
            device_name: navigator.userAgent,
            device_agent: navigator.userAgent,
            device_browser: navigator.userAgent,
        });

        if (!parsed.success) {
            const fieldErrors: Record<string, string> = {};

            parsed.error.errors.forEach((err) => {
                fieldErrors[err.path[0] as string] = err.message;
            });

            setErrors(fieldErrors);

            return;
        }

        setIsLoading(true);

        try {
            const result = await login(parsed.data);

            if (result.requires_verification) {
                navigate('/verify-email-prompt', {
                    state: { email: form.email },
                });

                return;
            }

            if (result.requires_otp) {
                navigate('/verify-otp');

                return;
            }

            navigate('/dashboard');
        } catch (err: any) {
            setServerError(
                err.response?.data?.message ||
                err.response?.data?.errors?.email?.[0] ||
                'Login failed. Please try again.'
            );
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
            <Card className="w-full max-w-md">
                <div className="text-center mb-8">
                    <h1 className="text-2xl font-bold text-gray-900">
                        Welcome back
                    </h1>
                    <p className="text-gray-500 mt-1">
                        Sign in to your account
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {serverError && (
                        <div className="p-3 rounded-lg bg-red-50 text-red-700 text-sm">
                            {serverError}
                        </div>
                    )}

                    <Input
                        id="email"
                        label="Email"
                        type="email"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(e) =>
                            setForm({ ...form, email: e.target.value })
                        }
                        error={errors.email}
                    />

                    <Input
                        id="password"
                        label="Password"
                        type="password"
                        placeholder="Enter your password"
                        value={form.password}
                        onChange={(e) =>
                            setForm({ ...form, password: e.target.value })
                        }
                        error={errors.password}
                    />

                    <div className="flex items-center justify-end">
                        <Link
                            to="/forgot-password"
                            className="text-sm text-blue-600 hover:text-blue-700"
                        >
                            Forgot password?
                        </Link>
                    </div>

                    <Button
                        type="submit"
                        className="w-full"
                        size="lg"
                        isLoading={isLoading}
                    >
                        Sign in
                    </Button>
                </form>

                <p className="text-center text-sm text-gray-500 mt-6">
                    Don't have an account?{' '}
                    <Link
                        to="/register"
                        className="text-blue-600 hover:text-blue-700 font-medium"
                    >
                        Sign up
                    </Link>
                </p>
            </Card>
        </div>
    );
}
