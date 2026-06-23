import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { forgotPasswordSchema } from '../../lib/auth-schema';
import api from '../../lib/api';

export function ForgotPasswordPage() {
    const [email, setEmail] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isLoading, setIsLoading] = useState(false);
    const [isSent, setIsSent] = useState(false);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setErrors({});

        const parsed = forgotPasswordSchema.safeParse({ email });

        if (!parsed.success) {
            setErrors({
                email: parsed.error.errors[0].message,
            });

            return;
        }

        setIsLoading(true);

        try {
            await api.post('/auth/forgot-password', parsed.data);

            setIsSent(true);
        } catch {
            setErrors({ email: 'Something went wrong. Try again.' });
        } finally {
            setIsLoading(false);
        }
    }

    if (isSent) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
                <Card className="w-full max-w-md text-center">
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">
                        Check your email
                    </h1>
                    <p className="text-gray-500">
                        If an account with {email} exists, we've sent a reset
                        link.
                    </p>
                    <Link
                        to="/login"
                        className="block mt-6 text-sm text-blue-600 hover:text-blue-700"
                    >
                        Back to login
                    </Link>
                </Card>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
            <Card className="w-full max-w-md">
                <div className="text-center mb-8">
                    <h1 className="text-2xl font-bold text-gray-900">
                        Forgot password?
                    </h1>
                    <p className="text-gray-500 mt-1">
                        Enter your email and we'll send you a reset link
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        id="email"
                        label="Email"
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        error={errors.email}
                    />

                    <Button
                        type="submit"
                        className="w-full"
                        size="lg"
                        isLoading={isLoading}
                    >
                        Send reset link
                    </Button>
                </form>

                <Link
                    to="/login"
                    className="block text-center text-sm text-blue-600 hover:text-blue-700 mt-6"
                >
                    Back to login
                </Link>
            </Card>
        </div>
    );
}
