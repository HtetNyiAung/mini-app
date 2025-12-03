<?php
// app/Http/Controllers/Admin/DashboardController.php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Services\OrderService;
use App\Services\CustomerService;
use App\Services\ProductService;
use Inertia\Inertia;

class DashboardController extends Controller
{
    protected $orderService;
    protected $customerService;
    protected $productService;

    public function __construct(
        OrderService $orderService,
        CustomerService $customerService,
        ProductService $productService
    ) {
        $this->orderService = $orderService;
        $this->customerService = $customerService;
        $this->productService = $productService;
    }

    public function index()
    {
        $stats = [
            'total_orders' => $this->orderService->getTotalCount(),
            'pending_orders' => $this->orderService->getCountByStatus('pending'),
            'total_customers' => $this->customerService->getTotalCount(),
            'total_products' => $this->productService->getTotalCount(),
            'recent_orders' => $this->orderService->getRecentOrders(5),
            'order_status_breakdown' => [
                'pending' => $this->orderService->getCountByStatus('pending'),
                'processing' => $this->orderService->getCountByStatus('processing'),
                'shipped' => $this->orderService->getCountByStatus('shipped'),
                'delivered' => $this->orderService->getCountByStatus('delivered'),
                'cancelled' => $this->orderService->getCountByStatus('cancelled'),
            ],
        ];

        return Inertia::render('Admin/Dashboard', [
            'stats' => $stats,
        ]);
    }
}
