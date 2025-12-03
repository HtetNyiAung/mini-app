<?php
// app/Providers/RepositoryServiceProvider.php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use App\Repositories\AdminRepository;
use App\Repositories\CustomerRepository;
use App\Repositories\CategoryRepository;
use App\Repositories\ProductRepository;
use App\Repositories\OrderRepository;
use App\Services\AdminService;
use App\Services\CustomerService;
use App\Services\CategoryService;
use App\Services\ProductService;
use App\Services\OrderService;

class RepositoryServiceProvider extends ServiceProvider
{
    public function register()
    {
        // Repositories
        $this->app->bind(AdminRepository::class);
        $this->app->bind(CustomerRepository::class);
        $this->app->bind(CategoryRepository::class);
        $this->app->bind(ProductRepository::class);
        $this->app->bind(OrderRepository::class);

        // Services
        $this->app->bind(AdminService::class, function ($app) {
            return new AdminService($app->make(AdminRepository::class));
        });

        $this->app->bind(CustomerService::class, function ($app) {
            return new CustomerService($app->make(CustomerRepository::class));
        });

        $this->app->bind(CategoryService::class, function ($app) {
            return new CategoryService($app->make(CategoryRepository::class));
        });

        $this->app->bind(ProductService::class, function ($app) {
            return new ProductService($app->make(ProductRepository::class));
        });

        $this->app->bind(OrderService::class, function ($app) {
            return new OrderService(
                $app->make(OrderRepository::class),
                $app->make(ProductRepository::class)
            );
        });
    }

    public function boot()
    {
        //
    }
}
