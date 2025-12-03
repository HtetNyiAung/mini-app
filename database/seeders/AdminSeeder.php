<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Admin;
use Illuminate\Support\Facades\Hash;
use Spatie\Permission\Models\Role;

class AdminSeeder extends Seeder
{
    public function run()
    {
        /** -------------------------------
         *  Create Users
         *  ------------------------------- */

        $superAdmin = Admin::create([
            'name' => 'Super Admin',
            'email' => 'superadmin@example.com',
            'password' => Hash::make('password'),
            'status' => 'active',
        ]);

        $admin = Admin::create([
            'name' => 'Admin User',
            'email' => 'admin@example.com',
            'password' => Hash::make('password'),
            'status' => 'active',
        ]);

        $manager = Admin::create([
            'name' => 'Manager User',
            'email' => 'manager@example.com',
            'password' => Hash::make('password'),
            'status' => 'active',
        ]);


        /** -------------------------------
         *  Assign Roles
         *  ------------------------------- */

        $superAdmin->assignRole('Super Admin');
        $admin->assignRole('Admin');
        $manager->assignRole('Manager');


        /** -------------------------------
         *  Give Permissions Based on Role
         *  ------------------------------- */

        // Super Admin
        $superRole = Role::where('name', 'Super Admin')->first();
        $superAdmin->syncPermissions($superRole->permissions);

        // Admin
        $adminRole = Role::where('name', 'Admin')->first();
        $admin->syncPermissions($adminRole->permissions);

        // Manager
        $managerRole = Role::where('name', 'Manager')->first();
        $manager->syncPermissions($managerRole->permissions);
    }
}
