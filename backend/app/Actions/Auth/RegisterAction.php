<?php

namespace App\Actions\Auth;

use App\Models\User;
use App\Mail\WelcomeMail;
use App\Actions\Auth\SendEmailVerificationAction;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;

class RegisterAction
{
    public function __construct(
        private SendEmailVerificationAction $sendEmailVerification,
    ) {}

    public function execute(array $data): User
    {
        return DB::transaction(function () use ($data) {
            $user = User::create([
                'first_name' => $data['first_name'],
                'last_name' => $data['last_name'],
                'email' => $data['email'],
                'mobile_no' => $data['mobile_no'],
                'password' => $data['password'],
                'onboarding_status' => 'pending',
            ]);

            Mail::to($user)->send(new WelcomeMail($user));

            $this->sendEmailVerification->execute($user);

            return $user;
        });
    }
}
