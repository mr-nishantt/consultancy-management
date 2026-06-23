import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { useAuth } from '../../hooks/useAuth';
import { registerSchema } from '../../lib/auth-schema';

export function RegisterPage() {
    const navigate = useNavigate();
    const register = useAuth((s) => s.register);
    const [form, setForm] = useState({
        first_name: '',
        last_name: '',
        email: '',
        mobile_no: '',
        password: '',
        password_confirmation: '',
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [serverError, setServerError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    function updateField(field: string, value: string) {
        setForm({ ...form, [field]: value });
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setErrors({});
        setServerError('');

        const parsed = registerSchema.safeParse(form);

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
            await register(parsed.data);

            navigate('/register-success', {
                state: { email: form.email },
            });
        } catch (err: any) {
            const apiErrors = err.response?.data?.errors;

            if (apiErrors) {
                const fieldErrors: Record<string, string> = {};

                Object.keys(apiErrors).forEach((key) => {
                    fieldErrors[key] = apiErrors[key][0];
                });

                setErrors(fieldErrors);
            } else {
                setServerError('Registration failed. Please try again.');
            }
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12">
            <Card className="w-full max-w-lg">
                <div className="text-center mb-8">
                    <h1 className="text-2xl font-bold text-gray-900">
                        Create an account
                    </h1>
                    <p className="text-gray-500 mt-1">
                        Fill in your details to get started
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {serverError && (
                        <div className="p-3 rounded-lg bg-red-50 text-red-700 text-sm">
                            {serverError}
                        </div>
                    )}

                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            id="first_name"
                            label="First name"
                            placeholder="John"
                            value={form.first_name}
                            onChange={(e) =>
                                updateField('first_name', e.target.value)
                            }
                            error={errors.first_name}
                        />
                        <Input
                            id="last_name"
                            label="Last name"
                            placeholder="Doe"
                            value={form.last_name}
                            onChange={(e) =>
                                updateField('last_name', e.target.value)
                            }
                            error={errors.last_name}
                        />
                    </div>

                    <Input
                        id="email"
                        label="Email"
                        type="email"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        error={errors.email}
                    />

                    <Input
                        id="mobile_no"
                        label="Mobile number"
                        type="tel"
                        placeholder="+1 234 567 890"
                        value={form.mobile_no}
                        onChange={(e) =>
                            updateField('mobile_no', e.target.value)
                        }
                        error={errors.mobile_no}
                    />

                    <Input
                        id="password"
                        label="Password"
                        type="password"
                        placeholder="At least 8 characters"
                        value={form.password}
                        onChange={(e) =>
                            updateField('password', e.target.value)
                        }
                        error={errors.password}
                    />

                    <Input
                        id="password_confirmation"
                        label="Confirm password"
                        type="password"
                        placeholder="Repeat your password"
                        value={form.password_confirmation}
                        onChange={(e) =>
                            updateField('password_confirmation', e.target.value)
                        }
                        error={errors.password_confirmation}
                    />

                    <Button
                        type="submit"
                        className="w-full"
                        size="lg"
                        isLoading={isLoading}
                    >
                        Create account
                    </Button>
                </form>

                <p className="text-center text-sm text-gray-500 mt-6">
                    Already have an account?{' '}
                    <Link
                        to="/login"
                        className="text-blue-600 hover:text-blue-700 font-medium"
                    >
                        Sign in
                    </Link>
                </p>
            </Card>
        </div>
    );
}
