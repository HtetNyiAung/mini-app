<?php
// routes/api.php

use App\Http\Controllers\Api\V1\CustomerAuthController;
use App\Http\Controllers\Api\V1\CustomerOrderController;
use App\Http\Controllers\Api\V1\ProductController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {

    // Public routes
    Route::post('customer/register', [CustomerAuthController::class, 'register']);
    Route::post('customer/login', [CustomerAuthController::class, 'login']);
    Route::post('customer/forgot-password', [CustomerAuthController::class, 'forgotPassword']);

    // Public product routes
    Route::get('products', [ProductController::class, 'index']);
    Route::get('products/search', [ProductController::class, 'search']);
    Route::get('products/featured', [ProductController::class, 'featured']);
    Route::get('products/new-arrivals', [ProductController::class, 'newArrivals']);
    Route::get('products/{product}', [ProductController::class, 'show']);
    Route::get('categories/{category}/products', [ProductController::class, 'getByCategory']);

    // Protected routes
    Route::middleware('auth:customer-api')->group(function () {
        Route::post('customer/logout', [CustomerAuthController::class, 'logout']);
        Route::get('customer/profile', [CustomerAuthController::class, 'profile']);
        Route::put('customer/profile', [CustomerAuthController::class, 'updateProfile']);

        // Orders
        Route::get('customer/orders', [CustomerOrderController::class, 'index']);
        Route::post('customer/orders', [CustomerOrderController::class, 'store']);
        Route::get('customer/orders/{order}', [CustomerOrderController::class, 'show']);
        Route::get('customer/orders/{order}/status', [CustomerOrderController::class, 'checkStatus']);
    });
});
