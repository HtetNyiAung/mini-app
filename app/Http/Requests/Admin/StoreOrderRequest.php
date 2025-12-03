<?php
// app/Http/Requests/Admin/StoreOrderRequest.php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class StoreOrderRequest extends FormRequest
{
    public function authorize()
    {
        return true;
    }

    public function rules()
    {
        return [
            'customer_id' => 'required|exists:customers,id',
            'shipping_address' => 'required|string|min:10',
            'payment_method' => 'required|in:COD',
            'items' => 'required|array|min:1',
            'items.*.product_id' => 'required|exists:products,id',
            'items.*.quantity' => 'required|integer|min:1',
        ];
    }

    public function messages()
    {
        return [
            'customer_id.required' => 'Please select a customer.',
            'items.required' => 'Please add at least one product to the order.',
            'items.*.quantity.min' => 'Quantity must be at least 1.',
        ];
    }
}
