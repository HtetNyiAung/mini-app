<?php

namespace App\Http\Resources\V1;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class OrderItemResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'quantity' => $this->quantity,
            'price_at_order' => (float) $this->price_at_order,
            'product' => new ProductResource($this->whenLoaded('product')),
            'subtotal' => (float) $this->quantity * $this->price_at_order,
        ];
    }
}
