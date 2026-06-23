<?php

namespace App\Actions\Auth;

use App\Models\User;
use App\Models\Otp;
use App\Mail\OtpMail;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;

class SendOtpAction
{
    public function execute(User $user, string $purpose): Otp
    {
        $code = str_pad((string) random_int(100000, 999999), 6, '0', STR_PAD_LEFT);

        $otp = Otp::create([
            'verifiable_id' => $user->id,
            'verifiable_type' => get_class($user),
            'code_hash' => bcrypt($code),
            'purpose' => $purpose,
            'expires_at' => now()->addMinutes(5),
        ]);

        Mail::to($user)->send(new OtpMail($user, $code, $purpose));

        return $otp;
    }
}
