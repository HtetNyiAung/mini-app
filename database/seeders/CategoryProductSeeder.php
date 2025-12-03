<?php
// database/seeders/CategoryProductSeeder.php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Category;
use App\Models\Product;
use App\Models\ProductImage;

class CategoryProductSeeder extends Seeder
{
    public function run()
    {
        // Create categories
        $electronics = Category::create([
            'name' => 'Electronics',
            'slug' => 'electronics',
        ]);

        $clothing = Category::create([
            'name' => 'Clothing',
            'slug' => 'clothing',
        ]);

        $books = Category::create([
            'name' => 'Books',
            'slug' => 'books',
        ]);

        // Create subcategories
        $smartphones = Category::create([
            'name' => 'Smartphones',
            'slug' => 'smartphones',
            'parent_id' => $electronics->id,
        ]);

        // Create products
        $products = [
            [
                'category_id' => $smartphones->id,
                'name' => 'iPhone 14 Pro',
                'slug' => 'iphone-14-pro',
                'sku' => 'IP14P-001',
                'description' => 'Latest iPhone with advanced features',
                'price' => 999.99,
                'stock_quantity' => 50,
                'status' => 'active',
            ],
            [
                'category_id' => $clothing->id,
                'name' => 'Cotton T-Shirt',
                'slug' => 'cotton-t-shirt',
                'sku' => 'CTS-001',
                'description' => 'Comfortable cotton t-shirt',
                'price' => 19.99,
                'stock_quantity' => 100,
                'status' => 'active',
            ],
            [
                'category_id' => $books->id,
                'name' => 'Laravel Guide Book',
                'slug' => 'laravel-guide-book',
                'sku' => 'LGB-001',
                'description' => 'Complete guide to Laravel development',
                'price' => 39.99,
                'stock_quantity' => 25,
                'status' => 'active',
            ],
        ];

        foreach ($products as $productData) {
            Product::create($productData);
        }
    }
}