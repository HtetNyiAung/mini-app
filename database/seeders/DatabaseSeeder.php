<?php
// database/seeders/DatabaseSeeder.php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;
use App\Models\Admin;
use App\Models\Category;
use App\Models\Product;
use App\Models\Customer;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run()
    {
        // Clear permission cache
        app()[\Spatie\Permission\PermissionRegistrar::class]->forgetCachedPermissions();

        // Create roles and permissions
        $this->call(RolePermissionSeeder::class);

        // Create admin users
        $this->call(AdminSeeder::class);

        // Create categories and products
        $this->call(CategoryProductSeeder::class);

        // Create customers
        $this->call(CustomerSeeder::class);
    }
}
