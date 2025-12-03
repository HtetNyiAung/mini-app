<?php
// app/Providers/ActionServiceProvider.php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use App\Actions\Orders\GetCustomerOrdersAction;
use App\Actions\Orders\CreateOrderAction;
use App\Actions\Orders\GetOrderDetailsAction;

class ActionServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->app->singleton(GetCustomerOrdersAction::class);
        $this->app->singleton(CreateOrderAction::class);
        $this->app->singleton(GetOrderDetailsAction::class);
    }
}
