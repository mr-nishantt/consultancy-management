<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class LoginLog extends Model
{
    use HasUuids;

    protected $fillable = [
        'user_id',
        'login_at',
        'logout_at',
        'login_ip',
        'logout_ip',
        'user_agent',
    ];

    protected function casts(): array
    {
        return [
            'login_at' => 'datetime',
            'logout_at' => 'datetime',
        ];
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
