import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { useAuth } from '../../hooks/useAuth';
import api from '../../lib/api';

export function EmailVerificationPage() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const token = searchParams.get('token') || '';
    const verifyEmail = useAuth((s) => s.verifyEmail);
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    async function handleVerify() {
        if (!email || !token) {
            setError('Missing email or verification token.');

            return;
        }

        setIsLoading(true);
        setError('');

        try {
            await verifyEmail(email, token);

            setMessage('Email verified successfully!');
            setTimeout(() => navigate('/login'), 2000);
        } catch (err: any) {
            setError(
                err.response?.data?.message ||
                err.response?.data?.errors?.token?.[0] ||
                'Verification failed.'
            );
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
            <Card className="w-full max-w-md text-center">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">
                    Email verification
                </h1>

                {message ? (
                    <div>
                        <p className="text-green-600 mb-4">{message}</p>
                        <p className="text-gray-500 text-sm">
                            Redirecting to login...
                        </p>
                    </div>
                ) : (
                    <div>
                        <p className="text-gray-500 mb-6">
                            Verify your email address to continue
                        </p>

                        {error && (
                            <p className="text-sm text-red-600 mb-4">
                                {error}
                            </p>
                        )}

                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full mb-4 px-3 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-500 outline-none"
                        />

                        <Button
                            onClick={handleVerify}
                            className="w-full"
                            size="lg"
                            isLoading={isLoading}
                        >
                            Verify email
                        </Button>
                    </div>
                )}
            </Card>
        </div>
    );
}
