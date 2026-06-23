<?php

namespace App\Actions\Auth;

use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class ResetPasswordAction
{
    public function execute(string $email, string $token, string $password): void
    {
        $record = DB::table('password_reset_tokens')
            ->where('email', $email)
            ->first();

        if (!$record || !Hash::check($token, $record->token)) {
            throw ValidationException::withMessages(['token' => 'Invalid or expired reset token.']);
        }

        $expiry = now()->subMinutes(60);
        if ($record->created_at < $expiry) {
            throw ValidationException::withMessages(['token' => 'Reset token has expired.']);
        }

        $user = User::where('email', $email)->first();
        $user->password = $password;
        $user->save();

        DB::table('password_reset_tokens')->where('email', $email)->delete();

        $user->tokens()->delete();
    }
}
