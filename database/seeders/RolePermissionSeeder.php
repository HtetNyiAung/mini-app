<?php
// database/seeders/RolePermissionSeeder.php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;

class RolePermissionSeeder extends Seeder
{
    public function run()
    {
        // Create permissions
        $permissions = [
            // Admin management permissions
            'admin.view',
            'admin.create',
            'admin.edit',
            'admin.delete',

            // Customer permissions
            'customer.view',
            'customer.create',
            'customer.edit',
            'customer.delete',

            // Category permissions
            'category.view',
            'category.create',
            'category.edit',
            'category.delete',

            // Product permissions
            'product.view',
            'product.create',
            'product.edit',
            'product.delete',

            // Order permissions
            'order.view',
            'order.create',
            'order.edit',
            'order.delete',
        ];

        foreach ($permissions as $permission) {
            Permission::firstOrCreate([
                'name' => $permission,
                'guard_name' => 'admin'
            ]);
        }

        // Create roles
        $superAdmin = Role::firstOrCreate([
            'name' => 'Super Admin',
            'guard_name' => 'admin'
        ]);

        $admin = Role::firstOrCreate([
            'name' => 'Admin',
            'guard_name' => 'admin'
        ]);

        $manager = Role::firstOrCreate([
            'name' => 'Manager',
            'guard_name' => 'admin'
        ]);

        // Assign all permissions to super admin
        $superAdmin->syncPermissions($permissions);

        // Assign specific permissions to admin role
        $adminPermissions = [
            'customer.view', 'customer.edit',
            'category.view', 'category.create', 'category.edit',
            'product.view', 'product.create', 'product.edit',
            'order.view', 'order.edit',
        ];
        $admin->syncPermissions($adminPermissions);

        // Assign specific permissions to manager role
        $managerPermissions = [
            'order.view', 'order.edit',
            'product.view',
            'customer.view',
        ];
        $manager->syncPermissions($managerPermissions);
    }
}
