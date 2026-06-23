<?php

namespace App\Actions\Auth;

use App\Models\User;
use App\Models\Otp;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class VerifyOtpAction
{
    public function execute(User $user, string $code, string $purpose): void
    {
        $otp = Otp::where('verifiable_id', $user->id)
            ->where('verifiable_type', get_class($user))
            ->where('purpose', $purpose)
            ->whereNull('verified_at')
            ->latest()
            ->first();

        if (!$otp) {
            throw ValidationException::withMessages(['code' => 'No OTP found. Request a new one.']);
        }

        if ($otp->isExpired()) {
            throw ValidationException::withMessages(['code' => 'OTP has expired. Request a new one.']);
        }

        if (!Hash::check($code, $otp->code_hash)) {
            throw ValidationException::withMessages(['code' => 'Invalid OTP code.']);
        }

        $otp->update(['verified_at' => now()]);
    }
}
