<?php
// app/Http/Controllers/Admin/AdminController.php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Services\AdminService;
use App\Http\Requests\Admin\StoreAdminRequest;
use App\Http\Requests\Admin\UpdateAdminRequest;
use Inertia\Inertia;
use Spatie\Permission\Models\Role;

class AdminController extends Controller
{
    protected $adminService;

    public function __construct(AdminService $adminService)
    {
        $this->adminService = $adminService;
    }

    public function index()
    {   
        $filters = request()->only(['search', 'status', 'per_page']);
        $admins = $this->adminService->getAdminsWithRoles($filters);
        $roles = Role::where('guard_name', 'admin')->get();

        return Inertia::render('Admin/Admins/Index', [
            'admins' => $admins,
            'roles' => $roles,
            'filters' => $filters,
        ]);
    }

    public function create()
    {
        $roles = Role::where('guard_name', 'admin')->get();

        return Inertia::render('Admin/Admins/Create', [
            'roles' => $roles,
        ]);
    }

    public function store(StoreAdminRequest $request)
    {
        $this->adminService->createAdmin($request->validated());

        return redirect()->route('admin.admins.index')
            ->with('success', 'Admin created successfully.');
    }

    public function edit($id)
    {
        $admin = $this->adminService->findOrFail($id);
        $admin->load('roles');
        $roles = Role::where('guard_name', 'admin')->get();

        return Inertia::render('Admin/Admins/Edit', [
            'admin' => $admin,
            'roles' => $roles,
        ]);
    }

    public function update(UpdateAdminRequest $request, $id)
    {
        $this->adminService->updateAdmin($id, $request->validated());

        return redirect()->route('admin.admins.index')
            ->with('success', 'Admin updated successfully.');
    }

    public function destroy($id)
    {
        // Prevent admin from deleting themselves
        if (auth('admin')->id() == $id) {
            return redirect()->back()
                ->with('error', 'You cannot delete your own account.');
        }

        $this->adminService->delete($id);

        return redirect()->route('admin.admins.index')
            ->with('success', 'Admin deleted successfully.');
    }
}
