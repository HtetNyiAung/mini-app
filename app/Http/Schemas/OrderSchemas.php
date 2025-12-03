<?php
// app/Http/Schemas/OrderSchemas.php

namespace App\Http\Schemas;

use OpenApi\Annotations as OA;

/**
 * @OA\Schema(
 *     schema="CreateOrderRequest",
 *     type="object",
 *     required={"items", "shipping_address", "payment_method"},
 *     @OA\Property(
 *         property="items",
 *         type="array",
 *         minItems=1,
 *         @OA\Items(ref="#/components/schemas/OrderItemRequest")
 *     ),
 *     @OA\Property(
 *         property="shipping_address",
 *         type="string",
 *         example="123 Main St, City, Country 12345",
 *         maxLength=500
 *     ),
 *     @OA\Property(
 *         property="payment_method",
 *         type="string",
 *         enum={"COD", "credit_card", "paypal"},
 *         example="COD"
 *     )
 * )
 *
 * @OA\Schema(
 *     schema="OrderItemRequest",
 *     type="object",
 *     required={"product_id", "quantity"},
 *     @OA\Property(
 *         property="product_id",
 *         type="integer",
 *         example=1
 *     ),
 *     @OA\Property(
 *         property="quantity",
 *         type="integer",
 *         minimum=1,
 *         example=2
 *     )
 * )
 *
 * @OA\Schema(
 *     schema="Order",
 *     type="object",
 *     @OA\Property(property="id", type="integer", example=1),
 *     @OA\Property(property="order_number", type="string", example="ORD-2024-001"),
 *     @OA\Property(property="customer_id", type="integer", example=5),
 *     @OA\Property(property="total_amount", type="number", format="float", example=99.99),
 *     @OA\Property(
 *         property="status",
 *         type="string",
 *         enum={"pending", "processing", "completed", "cancelled"},
 *         example="pending"
 *     ),
 *     @OA\Property(property="payment_method", type="string", example="COD"),
 *     @OA\Property(property="shipping_address", type="string", example="123 Main St, City, Country"),
 *     @OA\Property(
 *         property="items",
 *         type="array",
 *         @OA\Items(ref="#/components/schemas/OrderItem")
 *     ),
 *     @OA\Property(property="created_at", type="string", format="date-time"),
 *     @OA\Property(property="updated_at", type="string", format="date-time")
 * )
 *
 * @OA\Schema(
 *     schema="OrderItem",
 *     type="object",
 *     @OA\Property(property="id", type="integer", example=1),
 *     @OA\Property(property="product_id", type="integer", example=1),
 *     @OA\Property(property="quantity", type="integer", example=2),
 *     @OA\Property(property="unit_price", type="number", format="float", example=49.99),
 *     @OA\Property(property="subtotal", type="number", format="float", example=99.98),
 *     @OA\Property(property="product", ref="#/components/schemas/Product")
 * )
 */
class OrderSchemas
{
    // Order-related schemas only
}
