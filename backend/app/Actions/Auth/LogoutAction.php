<?php

namespace App\Actions\Auth;

use App\Models\User;
use App\Models\LoginLog;
use Illuminate\Support\Facades\Hash;

class LogoutAction
{
    public function execute(User $user, ?string $loginLogId, string $ip): void
    {
        $user->currentAccessToken()->delete();

        if ($loginLogId) {
            LoginLog::where('id', $loginLogId)
                ->where('user_id', $user->id)
                ->update([
                    'logout_at' => now(),
                    'logout_ip' => $ip,
                ]);
        }
    }
}
