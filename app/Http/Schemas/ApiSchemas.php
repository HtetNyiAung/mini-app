<?php
// app/Http/Schemas/ApiSchemas.php

namespace App\Http\Schemas;

use OpenApi\Annotations as OA;

/**
 * @OA\Info(
 *     title="Mini Shop API",
 *     version="1.0.0",
 *     description="Customer Orders Management API"
 * )
 *
 * @OA\Server(
 *     url="http://localhost:8000/api/v1",
 *     description="Local API Server"
 * )
 *
 * @OA\SecurityScheme(
 *     securityScheme="bearerAuth",
 *     type="http",
 *     scheme="bearer",
 *     bearerFormat="JWT"
 * )
 */
class ApiSchemas
{
    // This class only contains API info and security schemes
}
