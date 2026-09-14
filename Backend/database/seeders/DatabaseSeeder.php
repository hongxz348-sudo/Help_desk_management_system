<?php

namespace Database\Seeders;

use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $adminRole = Role::create([
            'RoleName' => 'admin'
        ]);
        $adminRole = Role::create([
            'RoleName' => 'employee'
        ]);

        User::create([
            'name' => 'admin',
            'email' => 'admin@gmail.com',
            'password' => Hash::make('admin123'),
            'role_id' => 1,
        ]);
        User::create([
            'name' => 'Hong',
            'email' => 'hong@gmail.com',
            'password' => Hash::make('1234'),
            'role_id' => 2,
        ]);
    }
}
