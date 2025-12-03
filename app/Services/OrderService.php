<?php
// app/Services/OrderService.php

namespace App\Services;

use App\Repositories\OrderRepository;
use App\Repositories\ProductRepository;
use App\Exceptions\OrderStatusException;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;

class OrderService extends BaseService
{
    protected $productRepository;

    public function __construct(
        OrderRepository $repository,
        ProductRepository $productRepository
    ) {
        parent::__construct($repository);
        $this->productRepository = $productRepository;
    }

    public function getOrdersWithCustomers(array $filters = []): LengthAwarePaginator
    {
        return $this->repository->getOrdersWithCustomers($filters);
    }

    public function getOrderWithDetails($id)
    {
        return $this->repository->getOrderWithDetails($id);
    }

    public function updateOrderStatus($id, $status)
    {
        $order = $this->repository->findOrFail($id);

        // Allow any status change for non-finished orders
        return $this->repository->update($id, ['status' => $status]);
    }

    public function updateOrder($id, array $data)
    {
        $order = $this->repository->findOrFail($id);

        // Check if order is finished (delivered or cancelled)
        if ($order->is_finished) {
            throw new OrderStatusException("Cannot update order. Order is already {$order->status} and cannot be modified.");
        }

        return $this->repository->update($id, $data);
    }

    public function createManualOrder(array $data)
    {
        // Calculate total amount
        $totalAmount = 0;
        $orderItems = [];

        foreach ($data['items'] as $item) {
            $product = $this->productRepository->find($item['product_id']);

            if (!$product) {
                throw new \Exception("Product not found: {$item['product_id']}");
            }

            if ($product->stock_quantity < $item['quantity']) {
                throw new \Exception("Insufficient stock for product: {$product->name}. Available: {$product->stock_quantity}");
            }

            $itemTotal = $product->price * $item['quantity'];
            $totalAmount += $itemTotal;

            $orderItems[] = [
                'product_id' => $product->id,
                'quantity' => $item['quantity'],
                'price_at_order' => $product->price,
            ];

            // Update product stock
            $this->productRepository->update($product->id, [
                'stock_quantity' => $product->stock_quantity - $item['quantity']
            ]);
        }

        // Create order
        $orderData = [
            'customer_id' => $data['customer_id'],
            'total_amount' => $totalAmount,
            'payment_method' => $data['payment_method'],
            'shipping_address' => $data['shipping_address'],
            'status' => 'pending',
        ];

        $order = $this->repository->create($orderData);

        // Create order items
        foreach ($orderItems as $orderItem) {
            $order->items()->create($orderItem);
        }

        return $order;
    }

    public function getTotalCount(): int
    {
        return $this->repository->getTotalCount();
    }

    public function getCountByStatus(string $status): int
    {
        return $this->repository->getCountByStatus($status);
    }

    public function getRecentOrders(int $limit = 5): Collection
    {
        return $this->repository->getRecentOrders($limit);
    }
}
