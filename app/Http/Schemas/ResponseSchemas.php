<?php
// app/Http/Schemas/ResponseSchemas.php

namespace App\Http\Schemas;

use OpenApi\Annotations as OA;

/**
 * @OA\Schema(
 *     schema="OrderListResponse",
 *     type="object",
 *     @OA\Property(property="success", type="boolean", example=true),
 *     @OA\Property(property="message", type="string", example="Orders retrieved successfully"),
 *     @OA\Property(
 *         property="data",
 *         type="object",
 *         @OA\Property(
 *             property="orders",
 *             type="array",
 *             @OA\Items(ref="#/components/schemas/Order")
 *         ),
 *         @OA\Property(
 *             property="pagination",
 *             ref="#/components/schemas/Pagination"
 *         )
 *     )
 * )
 *
 * @OA\Schema(
 *     schema="SingleOrderResponse",
 *     type="object",
 *     @OA\Property(property="success", type="boolean", example=true),
 *     @OA\Property(property="message", type="string", example="Order retrieved successfully"),
 *     @OA\Property(
 *         property="data",
 *         type="object",
 *         @OA\Property(property="order", ref="#/components/schemas/Order")
 *     )
 * )
 *
 * @OA\Schema(
 *     schema="OrderStatusResponse",
 *     type="object",
 *     @OA\Property(property="success", type="boolean", example=true),
 *     @OA\Property(property="message", type="string", example="Order status retrieved successfully"),
 *     @OA\Property(
 *         property="data",
 *         type="object",
 *         @OA\Property(property="order_id", type="integer", example=1),
 *         @OA\Property(property="order_number", type="string", example="ORD-2024-001"),
 *         @OA\Property(property="status", type="string", example="processing")
 *     )
 * )
 *
 * @OA\Schema(
 *     schema="SuccessResponse",
 *     type="object",
 *     @OA\Property(property="success", type="boolean", example=true),
 *     @OA\Property(property="message", type="string", example="Operation completed successfully"),
 *     @OA\Property(property="data", type="object")
 * )
 */
class ResponseSchemas
{
    // Response schemas only
}
