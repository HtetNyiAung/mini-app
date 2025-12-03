// resources/js/Pages/Dashboard.jsx

import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Dashboard({ orders, orderStats, customer }) {
    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    const getStatusBadgeClass = (status) => {
        const classes = {
            pending: 'bg-yellow-100 text-yellow-800',
            processing: 'bg-blue-100 text-blue-800',
            shipped: 'bg-indigo-100 text-indigo-800',
            delivered: 'bg-green-100 text-green-800',
            cancelled: 'bg-red-100 text-red-800',
        };
        return classes[status] || 'bg-gray-100 text-gray-800';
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

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Dashboard
                </h2>
            }
        >
            <Head title="Dashboard" />

            <div className="py-6">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    {/* Welcome Section */}
                    <div className="mb-8">
                        <h1 className="text-2xl font-bold text-gray-900">
                            Welcome back, {customer.name}!
                        </h1>
                        <p className="text-gray-600 mt-2">
                            Here's your order history and account overview.
                        </p>
                    </div>

                    {/* Statistics Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                            <div className="flex items-center">
                                <div className="flex-shrink-0 bg-blue-100 p-3 rounded-md">
                                    <span className="text-2xl">📦</span>
                                </div>
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-gray-500">Total Orders</p>
                                    <p className="text-2xl font-semibold text-gray-900">
                                        {orderStats.total_orders}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                            <div className="flex items-center">
                                <div className="flex-shrink-0 bg-yellow-100 p-3 rounded-md">
                                    <span className="text-2xl">⏳</span>
                                </div>
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-gray-500">Pending Orders</p>
                                    <p className="text-2xl font-semibold text-gray-900">
                                        {orderStats.pending_orders}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                            <div className="flex items-center">
                                <div className="flex-shrink-0 bg-green-100 p-3 rounded-md">
                                    <span className="text-2xl">💰</span>
                                </div>
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-gray-500">Total Spent</p>
                                    <p className="text-2xl font-semibold text-gray-900">
                                        ${parseFloat(orderStats.total_spent || 0).toFixed(2)}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Recent Orders Section */}
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 border-b border-gray-200">
                            <div className="flex justify-between items-center">
                                <h3 className="text-lg font-semibold text-gray-900">
                                    Recent Orders
                                </h3>

                            </div>
                        </div>

                        {orders.data.length > 0 ? (
                            <div className="divide-y divide-gray-200">
                                {orders.data.map((order) => (
                                    <div key={order.id} className="p-6 hover:bg-gray-50">
                                        <div className="flex justify-between items-start">
                                            <div className="flex-1">
                                                <div className="flex items-center justify-between">
                                                    <div>
                                                        <h4 className="text-lg font-medium text-gray-900">
                                                            Order #{order.id}
                                                        </h4>
                                                        <p className="text-sm text-gray-500 mt-1">
                                                            Placed on {formatDate(order.created_at)}
                                                        </p>
                                                    </div>
                                                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusBadgeClass(order.status)}`}>
                                                        <span className="mr-2">{getStatusIcon(order.status)}</span>
                                                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                                    </span>
                                                </div>

                                                <div className="mt-4">
                                                    <p className="text-sm text-gray-600">
                                                        <strong>Total:</strong> ${parseFloat(order.total_amount).toFixed(2)}
                                                    </p>
                                                    <p className="text-sm text-gray-600 mt-1">
                                                        <strong>Payment:</strong> {order.payment_method}
                                                    </p>
                                                    <p className="text-sm text-gray-600 mt-1">
                                                        <strong>Shipping:</strong> {order.shipping_address}
                                                    </p>
                                                </div>

                                                {order.items && order.items.length > 0 && (
                                                    <div className="mt-4">
                                                        <p className="text-sm font-medium text-gray-900 mb-2">
                                                            Items ({order.items.length}):
                                                        </p>
                                                        <div className="space-y-2">
                                                            {order.items.map((item) => (
                                                                <div key={item.id} className="flex items-center text-sm text-gray-600">
                                                                    <span className="w-2 h-2 bg-gray-300 rounded-full mr-3"></span>
                                                                    {item.quantity} x {item.product?.name || 'Product'}
                                                                    <span className="ml-auto">
                                                                        ${parseFloat(item.price_at_order * item.quantity).toFixed(2)}
                                                                    </span>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="p-12 text-center">
                                <div className="text-gray-400 text-6xl mb-4">📦</div>
                                <h3 className="text-lg font-medium text-gray-900 mb-2">
                                    No orders yet
                                </h3>
                                <p className="text-gray-500 mb-4">
                                    You haven't placed any orders yet. Start shopping to see your orders here.
                                </p>
                                <Link
                                    href={route('dashboard')}
                                    className="inline-flex items-center px-4 py-2 bg-blue-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-blue-700 focus:bg-blue-700 active:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition ease-in-out duration-150"
                                >
                                    Start Shopping
                                </Link>
                            </div>
                        )}

                        {/* Pagination */}
                        {orders.links && orders.data.length > 0 && (
                            <div className="px-6 py-4 border-t border-gray-200">
                                <div className="flex justify-between items-center">
                                    <div className="text-sm text-gray-700">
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
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
