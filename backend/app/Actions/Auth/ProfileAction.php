<?php

namespace App\Actions\Auth;

use App\Models\User;

class ProfileAction
{
    public function execute(User $user, array $data): User
    {
        $user->update($data);

        return $user->fresh();
    }
}
