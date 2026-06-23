<?php

namespace App\Actions\Auth;

use App\Models\User;
use App\Mail\EmailVerificationMail;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;

class SendEmailVerificationAction
{
    public function execute(User $user): void
    {
        $token = Str::random(64);

        $user->email_verification_token = $token;
        $user->email_verification_sent_at = now();
        $user->save();

        Mail::to($user)->send(new EmailVerificationMail($user, $token));
    }
}
