import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { useAuth } from '../../hooks/useAuth';
import api from '../../lib/api';

export function VerifyOtpPage() {
    const navigate = useNavigate();
    const storeVerifyOtp = useAuth((s) => s.verifyOtp);
    const [code, setCode] = useState(['', '', '', '', '', '']);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    function handleDigit(index: number, value: string) {
        if (!/^\d*$/.test(value)) return;

        const newCode = [...code];
        newCode[index] = value.slice(-1);
        setCode(newCode);
        setError('');

        if (value && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    }

    function handleKeyDown(index: number, e: React.KeyboardEvent) {
        if (e.key === 'Backspace' && !code[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError('');

        const fullCode = code.join('');

        if (fullCode.length !== 6) {
            setError('Please enter the complete 6-digit code');

            return;
        }

        setIsLoading(true);

        try {
            await storeVerifyOtp(fullCode);

            navigate('/dashboard');
        } catch (err: any) {
            setError(
                err.response?.data?.errors?.code?.[0] ||
                'Invalid code. Please try again.'
            );
        } finally {
            setIsLoading(false);
        }
    }

    async function handleResend() {
        try {
            await api.post('/auth/resend-otp');
        } catch {
            // silent
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
            <Card className="w-full max-w-md text-center">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">
                    Check your email
                </h1>
                <p className="text-gray-500 mb-8">
                    We sent a 6-digit verification code to your email
                </p>

                <form onSubmit={handleSubmit}>
                    <div className="flex gap-2 justify-center mb-6">
                        {code.map((digit, index) => (
                            <input
                                key={index}
                                ref={(el) => {
                                    inputRefs.current[index] = el;
                                }}
                                type="text"
                                inputMode="numeric"
                                maxLength={1}
                                value={digit}
                                onChange={(e) =>
                                    handleDigit(index, e.target.value)
                                }
                                onKeyDown={(e) => handleKeyDown(index, e)}
                                className="w-12 h-14 text-center text-xl font-bold border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        ))}
                    </div>

                    {error && (
                        <p className="text-sm text-red-600 mb-4">{error}</p>
                    )}

                    <Button
                        type="submit"
                        className="w-full"
                        size="lg"
                        isLoading={isLoading}
                    >
                        Verify code
                    </Button>
                </form>

                <button
                    onClick={handleResend}
                    className="mt-6 text-sm text-blue-600 hover:text-blue-700"
                >
                    Resend code
                </button>
            </Card>
        </div>
    );
}
