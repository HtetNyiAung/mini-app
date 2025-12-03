<?php
// app/Actions/Orders/GetCustomerOrdersAction.php

namespace App\Actions\Orders;

use App\Models\User;
use App\Models\Customer;
use App\Models\Order;
use Illuminate\Pagination\LengthAwarePaginator;

class GetCustomerOrdersAction
{
    public function execute(User|Customer $user, array $filters = [], int $perPage = 15): LengthAwarePaginator
    {
        // Determine the customer ID
        $customerId = $user instanceof Customer ? $user->id : $user->id;

        $query = Order::with(['items.product.images'])
            ->where('customer_id', $customerId)
            ->latest();

        // Apply filters if any
        if (!empty($filters['status'])) {
            $query->where('status', $filters['status']);
        }

        if (!empty($filters['date_from'])) {
            $query->whereDate('created_at', '>=', $filters['date_from']);
        }

        if (!empty($filters['date_to'])) {
            $query->whereDate('created_at', '<=', $filters['date_to']);
        }

        return $query->paginate($perPage);
    }
}
