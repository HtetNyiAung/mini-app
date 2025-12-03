<?php
// app/Services/ProductService.php

namespace App\Services;

use App\Repositories\ProductRepository;
use Illuminate\Database\Eloquent\Collection;

class ProductService extends BaseService
{
    public function __construct(ProductRepository $repository)
    {
        parent::__construct($repository);
    }

    public function getActiveProducts(): Collection
    {
        return $this->repository->getActiveProducts();
    }

    public function getTotalCount(): int
    {
        return $this->repository->getTotalCount();
    }
}
