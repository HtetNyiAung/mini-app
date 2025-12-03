<?php
// app/Repositories/OrderRepository.php

namespace App\Repositories;

use App\Models\Order;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;

class OrderRepository extends BaseRepository
{
    protected function model(): string
    {
        return Order::class;
    }

    public function getOrdersWithCustomers(array $filters = []): LengthAwarePaginator
    {
        $query = $this->model->with(['customer', 'items.product']);

        if (isset($filters['search'])) {
            $query->search($filters['search']);
        }

        if (isset($filters['status'])) {
            $query->where('status', $filters['status']);
        }

        return $query->orderBy('created_at', 'desc')
                    ->paginate($filters['per_page'] ?? 15);
    }

    public function getOrderWithDetails($id)
    {
        return $this->model->with(['customer', 'items.product'])
                          ->findOrFail($id);
    }

    public function getTotalCount(): int
    {
        return $this->model->count();
    }

    public function getCountByStatus(string $status): int
    {
        return $this->model->where('status', $status)->count();
    }

    public function getRecentOrders(int $limit = 5): Collection
    {
        return $this->model->with('customer')
                          ->orderBy('created_at', 'desc')
                          ->limit($limit)
                          ->get();
    }

}
