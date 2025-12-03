<?php

namespace App\Repositories;

use App\Models\Customer;
use Illuminate\Pagination\LengthAwarePaginator;

class CustomerRepository extends BaseRepository
{
    protected function model(): string
    {
        return Customer::class;
    }

    public function getCustomers(array $filters = []): LengthAwarePaginator
    {
        $query = $this->model->withCount('orders');

        if (isset($filters['search'])) {
            $query->search($filters['search']);
        }

        return $query->orderBy('created_at', 'desc')
            ->paginate($filters['per_page'] ?? 15);
    }

    /**
     * Get single customer with orders
     */
    public function getCustomerWithOrders(int $customerId): ?Customer
    {
        return Customer::with([
            'orders' => function($query) {
                $query->orderBy('created_at', 'desc')
                    ->with(['items']); // Remove 'status' for now to avoid scope issues
            }
        ])->find($customerId);
    }

    public function getTotalCount(): int
    {
        return $this->model->count();
    }
}
