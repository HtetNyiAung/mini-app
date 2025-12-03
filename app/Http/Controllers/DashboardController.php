<?php
// app/Http/Controllers/DashboardController.php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Services\CustomerService;
use Inertia\Inertia;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    protected $customerService;

    public function __construct(CustomerService $customerService)
    {
        $this->customerService = $customerService;
    }

    public function index(Request $request)
    {
        $customer = $request->user();

        // Get customer orders with pagination
        $orders = Order::where('customer_id', $customer->id)
            ->with(['items.product.images'])
            ->orderBy('created_at', 'desc')
            ->paginate(10);

        // Get order statistics
        $orderStats = [
            'total_orders' => $orders->total(),
            'pending_orders' => Order::where('customer_id', $customer->id)
                ->where('status', 'pending')
                ->count(),
            'total_spent' => Order::where('customer_id', $customer->id)
                ->where('status', '!=', 'cancelled')
                ->sum('total_amount'),
        ];

        return Inertia::render('Dashboard', [
            'orders' => $orders,
            'orderStats' => $orderStats,
            'customer' => $customer,
        ]);
    }
}
