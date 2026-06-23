import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';

export function RegisterSuccessPage() {
    const location = useLocation();
    const email = (location.state as any)?.email || 'your email';

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
            <Card className="w-full max-w-md text-center">
                <div className="mb-6">
                    <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                        <svg
                            className="w-6 h-6 text-green-600"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M5 13l4 4L19 7"
                            />
                        </svg>
                    </div>
                </div>

                <h1 className="text-2xl font-bold text-gray-900 mb-2">
                    Check your email
                </h1>

                <p className="text-gray-500 mb-6">
                    We sent a verification link to{' '}
                    <strong>{email}</strong>.
                    Click the link to activate your account.
                </p>

                <Link to="/login">
                    <Button variant="outline" className="w-full">
                        Go to login
                    </Button>
                </Link>
            </Card>
        </div>
    );
}
