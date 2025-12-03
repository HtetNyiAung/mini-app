<?php
// app/Services/AdminService.php

namespace App\Services;

use App\Repositories\AdminRepository;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;

class AdminService extends BaseService
{
    public function __construct(AdminRepository $repository)
    {
        parent::__construct($repository);
    }

    public function getAdminsWithRoles(array $filters = []): LengthAwarePaginator
    {
        return $this->repository->getAdminsWithRoles($filters);
    }

    public function createAdmin(array $data)
    {
        $data['password'] = bcrypt($data['password']);
        $admin = $this->repository->create($data);
        
        if (isset($data['roles'])) {
            $admin->syncRoles($data['roles']);
        }

        return $admin;
    }

    public function updateAdmin($id, array $data): bool
    {
        if (isset($data['password']) && !empty($data['password'])) {
            $data['password'] = bcrypt($data['password']);
        } else {
            unset($data['password']);
        }

        $admin = $this->repository->findOrFail($id);
        $result = $this->repository->update($id, $data);

        if (isset($data['roles'])) {
            $admin->syncRoles($data['roles']);
        }

        return $result;
    }
}