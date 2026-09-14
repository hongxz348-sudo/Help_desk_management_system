<?php

namespace Database\Seeders;

use App\Models\Permission;
use Illuminate\Database\Seeder;

class PermissionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $permissions = [
            'view_overview',   // មើលទំព័រ Overview
            'view_details',    // មើលទំព័រ Detail
            'create_data',     // បង្កើតទិន្នន័យថ្មី
            'edit_data',       // កែប្រែទិន្នន័យ
            'delete_data',     // លុបទិន្នន័យ
            'comment_ticket',  // វាយ Comment លើ Ticket
        ];
        $savedPermissions = [];
        foreach ($permissions as $permissionName) {
            $savedPermissions[$permissionName] = Permission::create(['name' => $permissionName]);
        }
    }
}
