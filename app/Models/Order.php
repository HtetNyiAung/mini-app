<?php
// app/Models/Order.php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Order extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'customer_id',
        'total_amount',
        'payment_method',
        'status',
        'shipping_address',
    ];

    protected $casts = [
        'total_amount' => 'decimal:2',
    ];

    // Relationships
    public function customer(): BelongsTo
    {
        return $this->belongsTo(Customer::class);
    }

    public function items(): HasMany
    {
        return $this->hasMany(OrderItem::class);
    }

    // Scopes
    public function scopeStatus($query, $status = null)
    {
        if ($status) {
            return $query->where('status', $status);
        }

        return $query;
    }

    public function scopeRecent($query)
    {
        return $query->orderBy('created_at', 'desc');
    }

    public function scopeSearch($query, $search)
    {
        return $query->whereHas('customer', function($q) use ($search) {
            $q->where('name', 'like', "%{$search}%")
                ->orWhere('email', 'like', "%{$search}%");
        });
    }

    // Methods
    public function canUpdateStatus($newStatus)
    {
        // If status is the same, cannot update
        if ($this->status === $newStatus) {
            return false;
        }

        // Define finished statuses that cannot be changed
        $finishedStatuses = ['delivered', 'cancelled'];

        // If current status is finished, cannot change
        if (in_array($this->status, $finishedStatuses)) {
            return false;
        }

        // Allow any status change for non-finished orders
        return true;
    }

    /**
     * Check if order is in a finished state (cannot be modified)
     */
    public function getIsFinishedAttribute(): bool
    {
        return in_array($this->status, ['delivered', 'cancelled']);
    }

    /**
     * Get the total quantity of items in the order.
     */
    public function getTotalQuantityAttribute(): int
    {
        return $this->items->sum('quantity');
    }

    /**
     * Check if order can be updated (not finished)
     */
    public function getCanBeUpdatedAttribute(): bool
    {
        return !$this->is_finished;
    }
}
