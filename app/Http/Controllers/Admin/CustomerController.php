<?php
// app/Http/Controllers/Admin/CustomerController.php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Services\CustomerService;
use App\Http\Requests\Admin\StoreCustomerRequest;
use App\Http\Requests\Admin\UpdateCustomerRequest;
use Inertia\Inertia;

class CustomerController extends Controller
{
    protected $customerService;

    public function __construct(CustomerService $customerService)
    {
        $this->customerService = $customerService;
    }

    public function index()
    {
        $filters = request()->only(['search', 'per_page']);
        $customers = $this->customerService->getCustomers($filters);

        return Inertia::render('Admin/Customers/Index', [
            'customers' => $customers,
            'filters' => $filters,
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Customers/Create');
    }

    public function store(StoreCustomerRequest $request)
    {
        try {
            $this->customerService->createCustomer($request->validated());

            return redirect()->route('admin.customers.index')
                ->with('success', 'Customer created successfully.');
        } catch (\Exception $e) {
            return redirect()->back()
                ->with('error', 'Failed to create customer: ' . $e->getMessage());
        }
    }

    public function show($id)
    {
        $customer = $this->customerService->getCustomerWithOrders($id);

        if (!$customer) {
            abort(404, 'Customer not found');
        }

        return Inertia::render('Admin/Customers/Show', [
            'customer' => $customer,
        ]);
    }

    public function edit($id)
    {
        $customer = $this->customerService->findOrFail($id);

        return Inertia::render('Admin/Customers/Edit', [
            'customer' => $customer,
        ]);
    }

    public function update(UpdateCustomerRequest $request, $id)
    {
        try {
            $this->customerService->updateCustomer($id, $request->validated());

            return redirect()->route('admin.customers.index')
                ->with('success', 'Customer updated successfully.');
        } catch (\Exception $e) {
            return redirect()->back()
                ->with('error', 'Failed to update customer: ' . $e->getMessage());
        }
    }

    public function destroy($id)
    {
        try {
            $this->customerService->delete($id);

            return redirect()->route('admin.customers.index')
                ->with('success', 'Customer deleted successfully.');
        } catch (\Exception $e) {
            return redirect()->back()
                ->with('error', 'Failed to delete customer: ' . $e->getMessage());
        }
    }
}
