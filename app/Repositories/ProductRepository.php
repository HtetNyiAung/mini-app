<?php
// app/Repositories/ProductRepository.php

namespace App\Repositories;

use App\Models\Product;
use Illuminate\Database\Eloquent\Collection;

class ProductRepository extends BaseRepository
{
    protected function model(): string
    {
        return Product::class;
    }

    public function getActiveProducts(): Collection
    {
        return $this->model->active()
            ->with('category')
            ->get();
    }

    public function getTotalCount(): int
    {
        return $this->model->count();
    }
}
