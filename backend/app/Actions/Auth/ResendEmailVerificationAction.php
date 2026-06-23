<?php

namespace App\Actions\Auth;

use App\Models\User;
use App\Actions\Auth\SendEmailVerificationAction;
use Illuminate\Validation\ValidationException;

class ResendEmailVerificationAction
{
    public function __construct(
        private SendEmailVerificationAction $sendEmailVerification,
    ) {}

    public function execute(User $user): void
    {
        if ($user->email_verified_at) {
            throw ValidationException::withMessages(['email' => 'Email already verified.']);
        }

        $this->sendEmailVerification->execute($user);
    }
}
