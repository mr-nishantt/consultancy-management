<?php

namespace App\Actions\Auth;

use App\Models\User;
use Illuminate\Validation\ValidationException;

class VerifyEmailAction
{
    public function execute(User $user, string $token): void
    {
        if ($user->email_verified_at) {
            throw ValidationException::withMessages(['email' => 'Email already verified.']);
        }

        if ($user->email_verification_token !== $token) {
            throw ValidationException::withMessages(['token' => 'Invalid verification token.']);
        }

        $user->email_verified_at = now();
        $user->email_verification_token = null;
        $user->email_verification_sent_at = null;
        $user->onboarding_status = 'email_verified';
        $user->save();
    }
}
