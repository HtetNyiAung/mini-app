<?php
// app/Actions/Orders/CreateOrderAction.php

namespace App\Actions\Orders;

use App\DataTransferObjects\OrderData;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use Illuminate\Support\Facades\DB;

class CreateOrderAction
{
    public function execute(OrderData $orderData, int $userId): Order
    {
        return DB::transaction(function () use ($orderData, $userId) {
            $totalAmount = 0;
            $orderItems = [];

            // Validate products and calculate total
            foreach ($orderData->items as $item) {
                $product = Product::active()->findOrFail($item['product_id']);

                if ($product->stock_quantity < $item['quantity']) {
                    throw new \Exception("Insufficient stock for product: {$product->name}");
                }

                $subtotal = $product->price * $item['quantity'];
                $totalAmount += $subtotal;

                $orderItems[] = [
                    'product_id' => $product->id,
                    'quantity' => $item['quantity'],
                    'price_at_order' => $product->price,
                    'subtotal' => $subtotal,
                ];

                // Update stock
                $product->decrement('stock_quantity', $item['quantity']);
            }

            // Create order with customer_id
            $order = Order::create([
                'customer_id' => $orderData->customer_id,
                'shipping_address' => $orderData->shipping_address,
                'payment_method' => $orderData->payment_method,
                'status' => 'pending',
                'total_amount' => $totalAmount,
            ]);

            // Create order items
            foreach ($orderItems as $item) {
                $order->items()->create($item);
            }

            return $order->fresh(['items.product.images']);
        });
    }
}
