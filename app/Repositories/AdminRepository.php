<?php
// app/Repositories/AdminRepository.php

namespace App\Repositories;

use App\Models\Admin;
use Illuminate\Pagination\LengthAwarePaginator;

class AdminRepository extends BaseRepository
{
    protected function model(): string
    {
        return Admin::class;
    }

    public function getAdminsWithRoles(array $filters = []): LengthAwarePaginator
    {
        $query = $this->model->with('roles');

        if (isset($filters['search'])) {
            $query->search($filters['search']);
        }

        if (isset($filters['status'])) {
            $query->where('status', $filters['status']);
        }

        return $query->paginate($filters['per_page'] ?? 15);
    }
}