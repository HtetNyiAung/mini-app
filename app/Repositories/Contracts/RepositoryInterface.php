<?php
// app/Repositories/Contracts/RepositoryInterface.php

namespace App\Repositories\Contracts;

interface RepositoryInterface
{
    public function all(array $columns = ['*']);
    public function find($id, array $columns = ['*']);
    public function findOrFail($id, array $columns = ['*']);
    public function create(array $data);
    public function update($id, array $data);
    public function delete($id);
    public function paginate($perPage = 15, array $columns = ['*']);
    public function with(array $relations);
    public function where($column, $value, $operator = '=');
    public function whereIn($column, array $values);
    public function orderBy($column, $direction = 'asc');
}