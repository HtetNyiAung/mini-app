<?php

namespace App\Services;

use App\Models\Customer; // Add this import
use App\Repositories\CustomerRepository;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\Hash;

class CustomerService extends BaseService
{
    public function __construct(CustomerRepository $repository)
    {
        parent::__construct($repository);
    }

    public function getCustomers(array $filters = []): LengthAwarePaginator
    {
        return $this->repository->getCustomers($filters);
    }

    /**
     * Get single customer with their orders (for show page)
     */
    public function getCustomerWithOrders(int $customerId): ?Customer
    {
        return $this->repository->getCustomerWithOrders($customerId);
    }

    public function getTotalCount(): int
    {
        return $this->repository->getTotalCount();
    }

    public function createCustomer(array $data)
    {
        $data['password'] = Hash::make($data['password']);
        return $this->repository->create($data);
    }

    public function updateCustomer($id, array $data)
    {
        if (isset($data['password']) && !empty($data['password'])) {
            $data['password'] = Hash::make($data['password']);
        } else {
            unset($data['password']);
        }

        return $this->repository->update($id, $data);
    }
}
