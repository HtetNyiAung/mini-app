<?php
// app/Http/Schemas/ProductSchemas.php

namespace App\Http\Schemas;

use OpenApi\Annotations as OA;

/**
 * @OA\Schema(
 *     schema="Product",
 *     type="object",
 *     @OA\Property(property="id", type="integer", example=1),
 *     @OA\Property(property="name", type="string", example="Wireless Headphones"),
 *     @OA\Property(property="description", type="string", example="High-quality wireless headphones"),
 *     @OA\Property(property="price", type="number", format="float", example=49.99),
 *     @OA\Property(property="stock_quantity", type="integer", example=100),
 *     @OA\Property(property="is_active", type="boolean", example=true),
 *     @OA\Property(
 *         property="images",
 *         type="array",
 *         @OA\Items(ref="#/components/schemas/Image")
 *     ),
 *     @OA\Property(property="created_at", type="string", format="date-time"),
 *     @OA\Property(property="updated_at", type="string", format="date-time")
 * )
 *
 * @OA\Schema(
 *     schema="Image",
 *     type="object",
 *     @OA\Property(property="id", type="integer", example=1),
 *     @OA\Property(property="url", type="string", example="https://example.com/images/product.jpg"),
 *     @OA\Property(property="alt_text", type="string", example="Wireless Headphones"),
 *     @OA\Property(property="is_primary", type="boolean", example=true)
 * )
 */
class ProductSchemas
{
    // Product-related schemas only
}
