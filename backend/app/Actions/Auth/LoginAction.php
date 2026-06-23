<?php

namespace App\Actions\Auth;

use App\Models\User;
use App\Models\LoginLog;
use App\Models\Device;
use App\Actions\Auth\SendOtpAction;
use Illuminate\Support\Facades\Hash;

class LoginAction
{
    public function __construct(
        private SendOtpAction $sendOtp,
    ) {}

    public function execute(User $user, string $deviceName, string $agent, string $browser, string $ip): array
    {
        $token = $user->createToken($deviceName)->plainTextToken;

        $this->logDevice($user, $deviceName, $agent, $browser, $ip);

        $log = LoginLog::create([
            'user_id' => $user->id,
            'login_at' => now(),
            'login_ip' => $ip,
            'user_agent' => $agent,
        ]);

        $this->sendOtp->execute($user, 'email');

        return [
            'token' => $token,
            'login_log_id' => $log->id,
        ];
    }

    private function logDevice(User $user, string $name, string $agent, string $browser, string $ip): void
    {
        Device::where('user_id', $user->id)->update(['is_current' => false]);

        Device::updateOrCreate(
            ['user_id' => $user->id, 'name' => $name],
            ['agent' => $agent, 'browser' => $browser, 'ip' => $ip, 'is_current' => true, 'last_active_at' => now()]
        );
    }
}
