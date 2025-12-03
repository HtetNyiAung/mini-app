<?php
// app/Exceptions/OrderStatusException.php

namespace App\Exceptions;

use Exception;

class OrderStatusException extends Exception
{
    protected $orderId;
    protected $currentStatus;
    protected $newStatus;

    public function __construct($message = "", $code = 0, Exception $previous = null)
    {
        parent::__construct($message, $code, $previous);
    }

    public static function finishedOrder($status, $orderId = null)
    {
        $message = "Cannot update order status. Order is already {$status} and cannot be modified.";
        if ($orderId) {
            $message .= " (Order #{$orderId})";
        }

        $exception = new self($message);
        $exception->orderId = $orderId;
        $exception->currentStatus = $status;

        return $exception;
    }

    public static function sameStatus($status, $orderId = null)
    {
        $message = "Order status is already '{$status}'";
        if ($orderId) {
            $message .= " for order #{$orderId}";
        }

        $exception = new self($message);
        $exception->orderId = $orderId;
        $exception->currentStatus = $status;
        $exception->newStatus = $status;

        return $exception;
    }

    // Getters for additional context
    public function getOrderId()
    {
        return $this->orderId;
    }

    public function getCurrentStatus()
    {
        return $this->currentStatus;
    }

    public function getNewStatus()
    {
        return $this->newStatus;
    }
}
