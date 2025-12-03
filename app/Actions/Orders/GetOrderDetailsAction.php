<?php
// app/Actions/Orders/GetOrderDetailsAction.php

namespace App\Actions\Orders;

use App\Models\Order;
use App\Models\User;

class GetOrderDetailsAction
{
    public function execute(int $orderId, User $user): ?Order
    {
        $order = Order::with(['items.product.images'])->find($orderId);

        if (!$order || $order->customer_id !== $user->id) {
            return null;
        }

        return $order;
    }
}
