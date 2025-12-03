<?php

namespace App\Services;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class ApiLoggerService
{
    public function logRequest(string $channel, $request)
    {
        $data = [
            'url' => $request->fullUrl(),
            'method' => $request->method(),
            'ip' => $request->ip(),
            'headers' => $request->headers->all(),
            'payload' => $request->all(),
        ];

        \Log::channel($channel)->info("API REQUEST\n" . json_encode($data, JSON_PRETTY_PRINT));
    }

    public function logResponse(string $channel, $response)
    {
        $formatted = [
            'status' => $response->status(),
            'body' => json_decode($response->getContent(), true),
        ];

        \Log::channel($channel)->info("API RESPONSE\n" . json_encode($formatted, JSON_PRETTY_PRINT));
    }

}
