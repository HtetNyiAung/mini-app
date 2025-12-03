<?php
// app/Http/Controllers/Api/V1/CustomerOrderController.php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\V1\CreateOrderRequest;
use App\Http\Resources\V1\OrderResource;
use App\Actions\Orders\CreateOrderAction;
use App\Actions\Orders\GetCustomerOrdersAction;
use App\Actions\Orders\GetOrderDetailsAction;
use App\DataTransferObjects\OrderData;
use App\Services\ApiLoggerService;
use App\Traits\ApiResponse;
use Illuminate\Http\Request;

class CustomerOrderController extends Controller
{
    use ApiResponse;

    public function __construct(
        private GetCustomerOrdersAction $getOrdersAction,
        private CreateOrderAction $createOrderAction,
        private GetOrderDetailsAction $getOrderDetailsAction,
        private ApiLoggerService $apiLogger
    ) {}

    public function index(Request $request)
    {
        try {
            $customer = $request->user();
            $filters = $request->only(['status', 'date_from', 'date_to']);
            $perPage = $request->get('per_page', 15);

            $orders = $this->getOrdersAction->execute($customer, $filters, $perPage);

            return $this->success([
                'orders' => OrderResource::collection($orders),
                'pagination' => [
                    'current_page' => $orders->currentPage(),
                    'per_page' => $orders->perPage(),
                    'total' => $orders->total(),
                    'last_page' => $orders->lastPage(),
                ]
            ], 'Orders retrieved successfully');

        } catch (\Exception $e) {
            return $this->error($e->getMessage(), 400);
        }
    }

    public function store(CreateOrderRequest $request)
    {
        // Log request
        $this->apiLogger->logRequest('customer_order', $request);

        $response = null;

        try {
            $orderData = OrderData::fromRequest($request);
            $order = $this->createOrderAction->execute($orderData, $request->user()->id);

            $response = $this->success([
                'order' => new OrderResource($order)
            ], 'Order created successfully', 201);

            return $response;

        } catch (\Exception $e) {

            $response = $this->error($e->getMessage(), 400);
            return $response;

        } finally {
            // Log response
            $this->apiLogger->logResponse('customer_order', $response);
        }
    }


    public function show(Request $request, $orderId)
    {
        $order = $this->getOrderDetailsAction->execute($orderId, $request->user());

        if (!$order) {
            return $this->unauthorized();
        }

        return $this->success([
            'order' => new OrderResource($order)
        ]);
    }

    public function checkStatus(Request $request, $orderId)
    {
        $order = $this->getOrderDetailsAction->execute($orderId, $request->user());

        if (!$order) {
            return $this->unauthorized();
        }

        return $this->success([
            'order_id' => $order->id,
            'order_number' => $order->order_number,
            'status' => $order->status,
        ]);
    }
}
