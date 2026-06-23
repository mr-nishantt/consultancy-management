import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { resetPasswordSchema } from '../../lib/auth-schema';
import api from '../../lib/api';

export function ResetPasswordPage() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const emailParam = searchParams.get('email') || '';
    const tokenParam = searchParams.get('token') || '';

    const [form, setForm] = useState({
        email: emailParam,
        token: tokenParam,
        password: '',
        password_confirmation: '',
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [serverError, setServerError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setErrors({});
        setServerError('');

        const parsed = resetPasswordSchema.safeParse(form);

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
            await api.post('/auth/reset-password', parsed.data);

            navigate('/login', {
                state: { message: 'Password reset successfully. Sign in.' },
            });
        } catch (err: any) {
            setServerError(
                err.response?.data?.errors?.token?.[0] ||
                err.response?.data?.message ||
                'Reset failed. Try again.'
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
                        Reset your password
                    </h1>
                    <p className="text-gray-500 mt-1">
                        Enter your new password
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {serverError && (
                        <div className="p-3 rounded-lg bg-red-50 text-red-700 text-sm">
                            {serverError}
                        </div>
                    )}

                    <input type="hidden" name="email" value={form.email} />
                    <input type="hidden" name="token" value={form.token} />

                    <Input
                        id="password"
                        label="New password"
                        type="password"
                        placeholder="At least 8 characters"
                        value={form.password}
                        onChange={(e) =>
                            setForm({ ...form, password: e.target.value })
                        }
                        error={errors.password}
                    />

                    <Input
                        id="password_confirmation"
                        label="Confirm new password"
                        type="password"
                        placeholder="Repeat your new password"
                        value={form.password_confirmation}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                password_confirmation: e.target.value,
                            })
                        }
                        error={errors.password_confirmation}
                    />

                    <Button
                        type="submit"
                        className="w-full"
                        size="lg"
                        isLoading={isLoading}
                    >
                        Reset password
                    </Button>
                </form>
            </Card>
        </div>
    );
}
