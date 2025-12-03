// resources/js/Pages/Admin/Orders/Index.jsx

import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, usePage } from '@inertiajs/react';
import { usePermissions } from '@/Hooks/usePermissions';
import { PERMISSIONS } from '@/Constants/Permissions';

export default function Index({ orders, filters, statusOptions }) {
    const { can } = usePermissions();
    const { auth } = usePage().props || {};
    const currentUserId = auth?.user?.id;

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

    const getStatusIcon = (status) => {
        const icons = {
            pending: '⏳',
            processing: '🔄',
            shipped: '🚚',
            delivered: '✅',
            cancelled: '❌',
        };
        return icons[status] || '📦';
    };

    const isFinishedOrder = (status) => {
        return status === 'delivered' || status === 'cancelled';
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    // Permission checks using constants
    const canCreateOrder = can(PERMISSIONS.ORDER.CREATE);
    const canEditOrder = can(PERMISSIONS.ORDER.EDIT);
    const canDeleteOrder = can(PERMISSIONS.ORDER.DELETE);
    const canViewOrders = can(PERMISSIONS.ORDER.VIEW);

    // If user doesn't have view permission, show access denied
    if (!canViewOrders) {
        return (
            <AdminLayout>
                <Head title="Access Denied" />
                <div className="text-center py-12">
                    <div className="text-red-400 text-6xl mb-4">🚫</div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">Access Denied</h3>
                    <p className="text-gray-500">
                        You don't have permission to view orders.
                    </p>
                </div>
            </AdminLayout>
        );
    }

    return (
        <AdminLayout>
            <Head title="Orders Management" />

            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-900">Orders Management</h1>
                <div className="flex items-center space-x-4">
                    <div className="text-sm text-gray-500">
                        Total: {orders.total} orders
                    </div>
                    {canCreateOrder && (
                        <Link
                            href={route('admin.orders.create')}
                            className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700"
                        >
                            Create Order
                        </Link>
                    )}
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white p-4 rounded-lg shadow mb-6">
                <div className="flex space-x-4 items-end">
                    <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Status Filter</label>
                        <select
                            value={filters.status || ''}
                            onChange={(e) => {
                                const url = new URL(window.location);
                                if (e.target.value) {
                                    url.searchParams.set('status', e.target.value);
                                } else {
                                    url.searchParams.delete('status');
                                }
                                window.location.href = url.toString();
                            }}
                            className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                        >
                            <option value="">All Statuses</option>
                            {statusOptions.map(status => (
                                <option key={status} value={status}>
                                    {status.charAt(0).toUpperCase() + status.slice(1)}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <Link
                            href={route('admin.orders.index')}
                            className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-300"
                        >
                            Clear Filters
                        </Link>
                    </div>
                </div>
            </div>

            {/* Orders Table */}
            <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Order ID
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Customer
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Total Amount
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Payment Method
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Date
                        </th>
                        {(canEditOrder || canDeleteOrder) && (
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Actions
                            </th>
                        )}
                    </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                    {orders.data.map((order) => {
                        const isFinished = isFinishedOrder(order.status);
                        const canEditThisOrder = canEditOrder && !isFinished;
                        const canDeleteThisOrder = canDeleteOrder && !isFinished;

                        return (
                            <tr key={order.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm font-medium text-gray-900">#{order.id}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm font-medium text-gray-900">{order.customer?.name}</div>
                                    <div className="text-sm text-gray-500">{order.customer?.email}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm font-medium text-gray-900">
                                        ${parseFloat(order.total_amount).toFixed(2)}
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex items-center">
                                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusBadgeClass(order.status)}`}>
                                            <span className="mr-1.5">{getStatusIcon(order.status)}</span>
                                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                            {isFinished && (
                                                <span className="ml-1.5 text-xs bg-gray-200 text-gray-600 px-1.5 py-0.5 rounded">
                                                    Final
                                                </span>
                                            )}
                                        </span>
                                    </div>
                                    {isFinished && (
                                        <div className="text-xs text-gray-500 mt-1">
                                            View details to manage
                                        </div>
                                    )}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm text-gray-900 uppercase">
                                        {order.payment_method}
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm text-gray-500">
                                        {formatDate(order.created_at)}
                                    </div>
                                </td>
                                {(canEditOrder || canDeleteOrder) && (
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        <Link
                                            href={route('admin.orders.edit', order.id)}
                                            className="text-indigo-600 hover:text-indigo-900 mr-3"
                                        >
                                            View Details
                                        </Link>
                                        {canEditThisOrder && (
                                            <span className="text-xs text-green-600">
                                                (Can update)
                                            </span>
                                        )}
                                        {!canEditThisOrder && isFinished && (
                                            <span className="text-xs text-gray-400">
                                                (Read only)
                                            </span>
                                        )}
                                    </td>
                                )}
                            </tr>
                        );
                    })}
                    </tbody>
                </table>

                {/* Empty State */}
                {orders.data.length === 0 && (
                    <div className="text-center py-12">
                        <div className="text-gray-400 text-6xl mb-4">🛒</div>
                        <h3 className="text-lg font-medium text-gray-900 mb-2">No orders found</h3>
                        <p className="text-gray-500">
                            {filters.status ? `No orders with status "${filters.status}"` : 'No orders have been placed yet.'}
                        </p>
                        {canCreateOrder && (
                            <Link
                                href={route('admin.orders.create')}
                                className="inline-block mt-4 bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700"
                            >
                                Create Your First Order
                            </Link>
                        )}
                        {!canCreateOrder && (
                            <p className="text-sm text-gray-500 mt-2">
                                You don't have permission to create orders.
                            </p>
                        )}
                    </div>
                )}

                {/* Pagination */}
                {orders.links && orders.data.length > 0 && (
                    <div className="bg-white px-4 py-3 border-t border-gray-200 sm:px-6">
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
                            <div className="text-sm text-gray-700 mb-2 sm:mb-0">
                                Showing {orders.from} to {orders.to} of {orders.total} results
                            </div>
                            <div className="flex space-x-1">
                                {orders.links.map((link, index) => (
                                    <Link
                                        key={index}
                                        href={link.url || '#'}
                                        className={`px-3 py-1 rounded text-sm ${
                                            link.active
                                                ? 'bg-blue-600 text-white'
                                                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                        } ${!link.url && 'opacity-50 cursor-not-allowed'}`}
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Status Legend */}
            <div className="mt-6 bg-gray-50 rounded-lg p-4">
                <h4 className="text-sm font-medium text-gray-700 mb-3">Status Legend</h4>
                <div className="flex flex-wrap gap-3">
                    {statusOptions.map(status => (
                        <div key={status} className="flex items-center">
                            <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${getStatusBadgeClass(status)}`}>
                                <span className="mr-1">{getStatusIcon(status)}</span>
                                {status.charAt(0).toUpperCase() + status.slice(1)}
                            </span>
                            {isFinishedOrder(status) && (
                                <span className="ml-1 text-xs text-gray-500">(Final)</span>
                            )}
                        </div>
                    ))}
                </div>
                <div className="mt-2 text-xs text-gray-500">
                    * Orders with "Final" status cannot be modified
                </div>

                {/* Permission Legend */}
                <div className="mt-4 pt-4 border-t border-gray-200">
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Your Permissions:</h4>
                    <div className="flex flex-wrap gap-4 text-xs">
                        <div className="flex items-center">
                            <span className={`w-3 h-3 rounded-full mr-2 ${canCreateOrder ? 'bg-green-500' : 'bg-red-500'}`}></span>
                            Create Orders: {canCreateOrder ? '✅ Allowed' : '❌ Denied'}
                        </div>
                        <div className="flex items-center">
                            <span className={`w-3 h-3 rounded-full mr-2 ${canEditOrder ? 'bg-green-500' : 'bg-red-500'}`}></span>
                            Edit Orders: {canEditOrder ? '✅ Allowed' : '❌ Denied'}
                        </div>
                        <div className="flex items-center">
                            <span className={`w-3 h-3 rounded-full mr-2 ${canDeleteOrder ? 'bg-green-500' : 'bg-red-500'}`}></span>
                            Delete Orders: {canDeleteOrder ? '✅ Allowed' : '❌ Denied'}
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
