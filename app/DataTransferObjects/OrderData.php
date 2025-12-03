<?php
// app/DataTransferObjects/OrderData.php

namespace App\DataTransferObjects;

use App\Http\Requests\Api\V1\CreateOrderRequest;

class OrderData
{
    public function __construct(
        public array $items,
        public string $shipping_address,
        public string $payment_method,
        public int $customer_id
    ) {}

    public static function fromRequest(CreateOrderRequest $request): self
    {
        // Ensure items
        $items = $request->input('items', []);

        // Validate each item
        foreach ($items as $index => $item) {
            if (!isset($item['product_id']) || !isset($item['quantity'])) {
                throw new \InvalidArgumentException("Item at index {$index} is missing required fields");
            }
        }

        return new self(
            items: $items,
            shipping_address: $request->input('shipping_address'),
            payment_method: $request->input('payment_method'),
            customer_id: $request->user()->id
        );
    }
}
