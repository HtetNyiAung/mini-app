<?php
// app/DataTransferObjects/OrderItemData.php

namespace App\DataTransferObjects;

class OrderItemData
{
    public function __construct(
        public int $product_id,
        public int $quantity
    ) {}

    public static function fromArray(array $data): self
    {
        return new self(
            product_id: $data['product_id'],
            quantity: $data['quantity']
        );
    }
}
