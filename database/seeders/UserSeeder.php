<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Ensure idempotency: update-or-create by unique email
        User::updateOrCreate(
            ['email' => 'dummy@example.com'],
            [
                'name' => 'Dummy User',
                'password' => Hash::make('password'),
            ]
        );
    }
}


