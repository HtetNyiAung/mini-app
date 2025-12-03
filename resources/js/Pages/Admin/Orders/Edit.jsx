// resources/js/Pages/Admin/Orders/Edit.jsx

import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, useForm, usePage, router } from '@inertiajs/react';
import { useState, useEffect } from 'react';

export default function Edit({ order, statusOptions }) {
    const { flash } = usePage().props;

    // Form for shipping address updates
    const { data, setData, put, processing, errors } = useForm({
        shipping_address: order.shipping_address,
    });

    const [currentStatus, setCurrentStatus] = useState(order.status);
    const [pendingAction, setPendingAction] = useState(null);
    const [localError, setLocalError] = useState(null);
    const [localSuccess, setLocalSuccess] = useState(null);
    const [statusProcessing, setStatusProcessing] = useState(false);

    // Clear local messages when flash changes
    useEffect(() => {
        if (flash?.error) {
            setLocalError(flash.error);
            setLocalSuccess(null);
        }
        if (flash?.success) {
            setLocalSuccess(flash.success);
            setLocalError(null);
        }
    }, [flash]);

    // Update current status when order prop changes
    useEffect(() => {
        setCurrentStatus(order.status);
    }, [order.status]);

    const isFinishedOrder = (status) => {
        return status === 'delivered' || status === 'cancelled';
    };

    const isFinished = isFinishedOrder(order.status);

    const submit = (e) => {
        e.preventDefault();
        setLocalError(null);
        setLocalSuccess(null);
        put(route('admin.orders.update', order.id));
    };

    const handleStatusUpdate = (newStatus) => {
        setLocalError(null);
        setLocalSuccess(null);

        if (isFinished) {
            setLocalError('Cannot update status of a finished order.');
            return;
        }

        if (currentStatus === newStatus) {
            setLocalError(`Order status is already ${newStatus}.`);
            return;
        }

        // Set pending action and show confirmation
        setPendingAction(newStatus);
    };

    const confirmStatusUpdate = () => {
        if (!pendingAction) return;

        const newStatus = pendingAction;
        setStatusProcessing(true);

        // Use router.patch directly with correct payload structure
        router.patch(route('admin.orders.update-status', order.id), {
            status: newStatus
        }, {
            preserveScroll: true,
            onSuccess: () => {
                setPendingAction(null);
                setCurrentStatus(newStatus);
                setLocalError(null);
                setLocalSuccess('Order status updated successfully.');
                setStatusProcessing(false);
            },
            onError: (errors) => {
                setPendingAction(null);
                setStatusProcessing(false);
                if (errors.status) {
                    setLocalError(errors.status);
                } else {
                    setLocalError('Failed to update order status.');
                }
            }
        });
    };

    const cancelStatusUpdate = () => {
        setPendingAction(null);
        setLocalError(null);
    };

    const quickStatusUpdate = (newStatus) => {
        setLocalError(null);
        setLocalSuccess(null);

        if (isFinished) {
            setLocalError('Cannot update status of a finished order.');
            return;
        }

        if (currentStatus === newStatus) {
            setLocalError(`Order status is already ${newStatus}.`);
            return;
        }

        if (confirm(`Are you sure you want to change order status from "${currentStatus}" to "${newStatus}"?`)) {
            setStatusProcessing(true);

            // Use router.patch directly with correct payload structure
            router.patch(route('admin.orders.update-status', order.id), {
                status: newStatus
            }, {
                preserveScroll: true,
                onSuccess: () => {
                    setCurrentStatus(newStatus);
                    setLocalError(null);
                    setLocalSuccess('Order status updated successfully.');
                    setStatusProcessing(false);
                },
                onError: (errors) => {
                    setStatusProcessing(false);
                    if (errors.status) {
                        setLocalError(errors.status);
                    } else {
                        setLocalError('Failed to update order status.');
                    }
                }
            });
        }
    };

    const getStatusBadgeClass = (status) => {
        const classes = {
            pending: 'bg-yellow-100 text-yellow-800 border border-yellow-200',
            processing: 'bg-blue-100 text-blue-800 border border-blue-200',
            shipped: 'bg-indigo-100 text-indigo-800 border border-indigo-200',
            delivered: 'bg-green-100 text-green-800 border border-green-200',
            cancelled: 'bg-red-100 text-red-800 border border-red-200',
        };
        return classes[status] || 'bg-gray-100 text-gray-800 border border-gray-200';
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const calculateItemTotal = (item) => {
        return parseFloat(item.price_at_order) * item.quantity;
    };

    const orderTotal = order.items.reduce((total, item) => total + calculateItemTotal(item), 0);

    return (
        <AdminLayout>
            <Head title={`Order #${order.id}`} />

            {/* Flash Messages */}
            {localError && (
                <div className="mb-6 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                    {localError}
                </div>
            )}

            {localSuccess && (
                <div className="mb-6 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
                    {localSuccess}
                </div>
            )}

            {/* Confirmation Modal */}
            {pendingAction && (
                <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
                    <div className="relative top-20 mx-auto p-5 border w-full max-w-md shadow-lg rounded-md bg-white">
                        <div className="mt-3">
                            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-yellow-100">
                                <span className="text-yellow-600 text-xl">⚠️</span>
                            </div>
                            <div className="mt-2 text-center">
                                <h3 className="text-lg font-medium text-gray-900">Confirm Status Update</h3>
                                <div className="mt-2 px-4 py-3">
                                    <p className="text-sm text-gray-500">
                                        Are you sure you want to change order status from
                                        <span className="font-semibold mx-1">"{currentStatus}"</span>
                                        to
                                        <span className="font-semibold mx-1">"{pendingAction}"</span>?
                                    </p>
                                    <div className="mt-4 flex items-center justify-center space-x-3">
                                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusBadgeClass(currentStatus)}`}>
                                            {currentStatus}
                                        </span>
                                        <span className="text-gray-400">→</span>
                                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusBadgeClass(pendingAction)}`}>
                                            {pendingAction}
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-4 flex justify-center space-x-3">
                                <button
                                    onClick={cancelStatusUpdate}
                                    className="px-4 py-2 bg-gray-300 text-gray-700 text-sm font-medium rounded-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={confirmStatusUpdate}
                                    disabled={statusProcessing}
                                    className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                                >
                                    {statusProcessing ? 'Updating...' : 'Confirm Update'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Order #{order.id}</h1>
                    <p className="text-sm text-gray-500">
                        Placed on {formatDate(order.created_at)}
                        {isFinished && (
                            <span className="ml-2 px-2 py-1 bg-gray-200 text-gray-700 text-xs rounded-full">
                                Finished Order
                            </span>
                        )}
                    </p>
                </div>
                <div className="flex space-x-3">
                    <Link
                        href={route('admin.orders.index')}
                        className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-300"
                    >
                        Back to Orders
                    </Link>
                    <Link
                        href={route('admin.orders.create')}
                        className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700"
                    >
                        Create New Order
                    </Link>
                </div>
            </div>

            {isFinished && (
                <div className="mb-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <div className="flex">
                        <div className="flex-shrink-0">
                            <span className="text-yellow-400 text-lg">⚠️</span>
                        </div>
                        <div className="ml-3">
                            <h3 className="text-sm font-medium text-yellow-800">
                                Finished Order
                            </h3>
                            <div className="mt-2 text-sm text-yellow-700">
                                <p>
                                    This order is marked as <strong>{order.status}</strong> and cannot be modified.
                                    Finished orders (delivered or cancelled) are locked to maintain order history integrity.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Order Details */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Order Summary */}
                    <div className="bg-white shadow rounded-lg">
                        <div className="px-6 py-4 border-b border-gray-200">
                            <h3 className="text-lg font-medium text-gray-900">Order Summary</h3>
                        </div>
                        <div className="p-6">
                            <div className="space-y-4">
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Customer:</span>
                                    <span className="font-medium">{order.customer?.name}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Email:</span>
                                    <span className="font-medium">{order.customer?.email}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Payment Method:</span>
                                    <span className="font-medium uppercase">{order.payment_method}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Order Status:</span>
                                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusBadgeClass(currentStatus)}`}>
                                        {currentStatus.charAt(0).toUpperCase() + currentStatus.slice(1)}
                                        {isFinishedOrder(currentStatus) && ' (Finished)'}
                                    </span>
                                </div>
                                <div className="flex justify-between text-lg font-bold pt-4 border-t border-gray-200">
                                    <span>Total Amount:</span>
                                    <span>${parseFloat(order.total_amount).toFixed(2)}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Order Items */}
                    <div className="bg-white shadow rounded-lg">
                        <div className="px-6 py-4 border-b border-gray-200">
                            <h3 className="text-lg font-medium text-gray-900">Order Items ({order.items.length})</h3>
                        </div>
                        <div className="p-6">
                            <div className="space-y-4">
                                {order.items.map((item) => (
                                    <div key={item.id} className="flex items-center justify-between py-3 border-b border-gray-100">
                                        <div className="flex items-center">
                                            <div className="ml-4">
                                                <div className="text-sm font-medium text-gray-900">
                                                    {item.product?.name}
                                                </div>
                                                <div className="text-sm text-gray-500">
                                                    SKU: {item.product?.sku}
                                                </div>
                                                <div className="text-sm text-gray-500">
                                                    Price: ${parseFloat(item.price_at_order).toFixed(2)}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-sm text-gray-900">
                                                ${parseFloat(item.price_at_order).toFixed(2)} × {item.quantity}
                                            </div>
                                            <div className="text-sm font-medium text-gray-900">
                                                ${calculateItemTotal(item).toFixed(2)}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                {/* Order Total */}
                                <div className="flex justify-between text-lg font-bold pt-4 border-t border-gray-200">
                                    <span>Order Total:</span>
                                    <span>${orderTotal.toFixed(2)}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Shipping Address */}
                    <div className="bg-white shadow rounded-lg">
                        <div className="px-6 py-4 border-b border-gray-200">
                            <h3 className="text-lg font-medium text-gray-900">Shipping Address</h3>
                        </div>
                        <div className="p-6">
                            <form onSubmit={submit}>
                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Shipping Address
                                    </label>
                                    <textarea
                                        value={data.shipping_address}
                                        onChange={(e) => setData('shipping_address', e.target.value)}
                                        rows="4"
                                        disabled={isFinished}
                                        className={`w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 ${
                                            isFinished ? 'bg-gray-100 cursor-not-allowed opacity-50' : ''
                                        }`}
                                        placeholder={isFinished ? "Cannot modify finished order" : "Enter shipping address..."}
                                    />
                                    {errors.shipping_address && (
                                        <p className="mt-1 text-sm text-red-600">{errors.shipping_address}</p>
                                    )}
                                    {isFinished && (
                                        <p className="mt-1 text-sm text-gray-500">
                                            Shipping address cannot be modified for finished orders.
                                        </p>
                                    )}
                                </div>
                                <button
                                    type="submit"
                                    disabled={processing || isFinished}
                                    className={`px-4 py-2 rounded-md text-sm font-medium ${
                                        isFinished
                                            ? 'bg-gray-400 text-gray-200 cursor-not-allowed'
                                            : 'bg-blue-600 text-white hover:bg-blue-700'
                                    } disabled:opacity-50`}
                                >
                                    {processing ? 'Updating...' : isFinished ? 'Cannot Update Finished Order' : 'Update Address'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

                {/* Order Actions */}
                <div className="space-y-6">
                    {/* Status Update */}
                    <div className="bg-white shadow rounded-lg">
                        <div className="px-6 py-4 border-b border-gray-200">
                            <h3 className="text-lg font-medium text-gray-900">
                                Update Status
                                {isFinished && <span className="text-sm text-gray-500 ml-2">(Locked)</span>}
                            </h3>
                        </div>
                        <div className="p-6">
                            {isFinished ? (
                                <div className="text-center py-4">
                                    <div className="text-gray-400 text-4xl mb-2">🔒</div>
                                    <p className="text-sm text-gray-600">
                                        This order is finished and cannot be modified.
                                    </p>
                                    <div className="mt-2">
                                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusBadgeClass(currentStatus)}`}>
                                            {currentStatus.charAt(0).toUpperCase() + currentStatus.slice(1)}
                                        </span>
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {statusOptions.map((status) => (
                                        <button
                                            key={status}
                                            onClick={() => handleStatusUpdate(status)}
                                            disabled={currentStatus === status || statusProcessing}
                                            className={`w-full text-left px-4 py-3 rounded-md text-sm font-medium transition-all duration-200 ${
                                                currentStatus === status
                                                    ? 'bg-blue-600 text-white shadow-md border-2 border-blue-700 cursor-default'
                                                    : isFinishedOrder(status)
                                                        ? 'bg-gray-100 text-gray-500 cursor-not-allowed border border-gray-200'
                                                        : 'bg-gray-50 text-gray-700 hover:bg-gray-100 hover:border-gray-300 border border-transparent hover:border-gray-300'
                                            } disabled:opacity-50`}
                                        >
                                            <div className="flex justify-between items-center">
                                                <span className="font-medium">
                                                    {status.charAt(0).toUpperCase() + status.slice(1)}
                                                </span>
                                                <div className="flex items-center space-x-2">
                                                    {currentStatus === status && (
                                                        <span className="text-xs bg-blue-500 text-white px-2 py-1 rounded">
                                                            Current
                                                        </span>
                                                    )}
                                                    {isFinishedOrder(status) && (
                                                        <span className="text-xs bg-gray-200 text-gray-600 px-2 py-1 rounded">
                                                            Final
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                            {currentStatus === status && (
                                                <div className="mt-1 text-xs text-blue-100">
                                                    ✓ Currently selected
                                                </div>
                                            )}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Current Status Display */}
                    <div className="bg-white shadow rounded-lg">
                        <div className="px-6 py-4 border-b border-gray-200">
                            <h3 className="text-lg font-medium text-gray-900">Current Status</h3>
                        </div>
                        <div className="p-6">
                            <div className="text-center">
                                <div className={`inline-flex items-center px-4 py-2 rounded-full text-lg font-bold ${getStatusBadgeClass(currentStatus)}`}>
                                    <span className="mr-2">
                                        {currentStatus === 'pending' && '⏳'}
                                        {currentStatus === 'processing' && '🔄'}
                                        {currentStatus === 'shipped' && '🚚'}
                                        {currentStatus === 'delivered' && '✅'}
                                        {currentStatus === 'cancelled' && '❌'}
                                    </span>
                                    {currentStatus.charAt(0).toUpperCase() + currentStatus.slice(1)}
                                </div>
                                {isFinishedOrder(currentStatus) && (
                                    <p className="mt-2 text-sm text-gray-600">
                                        This order is completed and cannot be modified.
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Quick Actions */}
                    {!isFinished && (
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                            <h4 className="text-sm font-medium text-blue-800 mb-2">Quick Actions</h4>
                            <div className="space-y-2">
                                <button
                                    onClick={() => quickStatusUpdate('processing')}
                                    disabled={currentStatus === 'processing' || statusProcessing}
                                    className={`w-full px-3 py-2 rounded text-sm transition-colors ${
                                        currentStatus === 'processing'
                                            ? 'bg-blue-300 text-blue-700 cursor-not-allowed'
                                            : 'bg-blue-600 text-white hover:bg-blue-700'
                                    } disabled:opacity-50`}
                                >
                                    {currentStatus === 'processing' ? '✓ Processing' : 'Mark as Processing'}
                                </button>
                                <button
                                    onClick={() => quickStatusUpdate('shipped')}
                                    disabled={currentStatus === 'shipped' || statusProcessing}
                                    className={`w-full px-3 py-2 rounded text-sm transition-colors ${
                                        currentStatus === 'shipped'
                                            ? 'bg-indigo-300 text-indigo-700 cursor-not-allowed'
                                            : 'bg-indigo-600 text-white hover:bg-indigo-700'
                                    } disabled:opacity-50`}
                                >
                                    {currentStatus === 'shipped' ? '✓ Shipped' : 'Mark as Shipped'}
                                </button>
                                <button
                                    onClick={() => quickStatusUpdate('cancelled')}
                                    disabled={currentStatus === 'cancelled' || statusProcessing}
                                    className={`w-full px-3 py-2 rounded text-sm transition-colors ${
                                        currentStatus === 'cancelled'
                                            ? 'bg-red-300 text-red-700 cursor-not-allowed'
                                            : 'bg-red-600 text-white hover:bg-red-700'
                                    } disabled:opacity-50`}
                                >
                                    {currentStatus === 'cancelled' ? '✓ Cancelled' : 'Cancel Order'}
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AdminLayout>
    );
}
