<?php
// app/Http/Controllers/Admin/OrderController.php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Services\OrderService;
use App\Services\CustomerService;
use App\Services\ProductService;
use App\Http\Requests\Admin\UpdateOrderStatusRequest;
use App\Http\Requests\Admin\UpdateOrderRequest;
use App\Http\Requests\Admin\StoreOrderRequest;
use App\Exceptions\OrderStatusException;
use Inertia\Inertia;

class OrderController extends Controller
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
        $filters = request()->only(['search', 'status', 'per_page']);
        $orders = $this->orderService->getOrdersWithCustomers($filters);

        return Inertia::render('Admin/Orders/Index', [
            'orders' => $orders,
            'filters' => $filters,
            'statusOptions' => [
                'pending', 'processing', 'shipped', 'delivered', 'cancelled'
            ],
        ]);
    }

    public function create()
    {
        $customers = $this->customerService->getAll();
        $products = $this->productService->getActiveProducts();

        return Inertia::render('Admin/Orders/Create', [
            'customers' => $customers,
            'products' => $products,
        ]);
    }

    public function store(StoreOrderRequest $request)
    {
        try {
            $order = $this->orderService->createManualOrder($request->validated());

            return redirect()->route('admin.orders.edit', $order->id)
                ->with('success', 'Order created successfully.');
        } catch (\Exception $e) {
            return redirect()->back()
                ->with('error', 'Failed to create order: ' . $e->getMessage());
        }
    }

    public function edit($id)
    {
        $order = $this->orderService->getOrderWithDetails($id);

        return Inertia::render('Admin/Orders/Edit', [
            'order' => $order,
            'statusOptions' => [
                'pending', 'processing', 'shipped', 'delivered', 'cancelled'
            ],
        ]);
    }

    public function update(UpdateOrderRequest $request, $id)
    {
        try {
            $this->orderService->updateOrder($id, $request->validated());

            // Stay on the same page after update
            return redirect()->back()
                ->with('success', 'Order updated successfully.');
        } catch (OrderStatusException $e) {
            return redirect()->back()->with('error', $e->getMessage());
        } catch (\Exception $e) {
            return redirect()->back()->with('error', 'Failed to update order: ' . $e->getMessage());
        }
    }

    public function updateStatus(UpdateOrderStatusRequest $request, $id)
    {
        try {
            $this->orderService->updateOrderStatus($id, $request->status);

            return redirect()->back()->with('success', 'Order status updated successfully.');
        } catch (OrderStatusException $e) {
            return redirect()->back()->with('error', $e->getMessage());
        } catch (\Exception $e) {
            return redirect()->back()->with('error', 'Failed to update order status: ' . $e->getMessage());
        }
    }

    public function destroy($id)
    {
        try {
            $this->orderService->deleteOrder($id);

            return redirect()->route('admin.orders.index')
                ->with('success', 'Order deleted successfully.');
        } catch (\Exception $e) {
            return redirect()->back()->with('error', 'Failed to delete order: ' . $e->getMessage());
        }
    }
}
