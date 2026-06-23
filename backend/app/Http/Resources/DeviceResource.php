<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class DeviceResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'agent' => $this->agent,
            'browser' => $this->browser,
            'ip' => $this->ip,
            'is_current' => $this->is_current,
            'last_active_at' => $this->last_active_at,
        ];
    }
}
