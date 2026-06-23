<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class LoginLogResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'login_at' => $this->login_at,
            'logout_at' => $this->logout_at,
            'login_ip' => $this->login_ip,
            'logout_ip' => $this->logout_ip,
            'user_agent' => $this->user_agent,
        ];
    }
}
