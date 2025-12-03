// resources/js/Pages/Admin/Dashboard.jsx

import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link } from '@inertiajs/react';

export default function Dashboard({ stats }) {
    const statusColors = {
        pending: 'yellow',
        processing: 'blue',
        shipped: 'indigo',
        delivered: 'green',
        cancelled: 'red'
    };

    const getStatusColor = (status) => {
        return statusColors[status] || 'gray';
    };

    return (
        <AdminLayout>
            <Head title="Admin Dashboard" />

            <div className="py-6">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
                </div>

                {/* Stats Grid */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {/* Total Orders */}
                        <div className="bg-white overflow-hidden shadow rounded-lg">
                            <div className="p-5">
                                <div className="flex items-center">
                                    <div className="flex-shrink-0">
                                        <div className="w-8 h-8 bg-blue-500 rounded-md flex items-center justify-center">
                                            <span className="text-white text-lg">📦</span>
                                        </div>
                                    </div>
                                    <div className="ml-5 w-0 flex-1">
                                        <dl>
                                            <dt className="text-sm font-medium text-gray-500 truncate">
                                                Total Orders
                                            </dt>
                                            <dd className="text-lg font-medium text-gray-900">
                                                {stats?.total_orders || 0}
                                            </dd>
                                        </dl>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-gray-50 px-5 py-3">
                                <div className="text-sm">
                                    <Link
                                        href={route('admin.orders.index')}
                                        className="font-medium text-blue-600 hover:text-blue-500"
                                    >
                                        View all orders
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Pending Orders */}
                        <div className="bg-white overflow-hidden shadow rounded-lg">
                            <div className="p-5">
                                <div className="flex items-center">
                                    <div className="flex-shrink-0">
                                        <div className="w-8 h-8 bg-yellow-500 rounded-md flex items-center justify-center">
                                            <span className="text-white text-lg">⏳</span>
                                        </div>
                                    </div>
                                    <div className="ml-5 w-0 flex-1">
                                        <dl>
                                            <dt className="text-sm font-medium text-gray-500 truncate">
                                                Pending Orders
                                            </dt>
                                            <dd className="text-lg font-medium text-gray-900">
                                                {stats?.pending_orders || 0}
                                            </dd>
                                        </dl>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-gray-50 px-5 py-3">
                                <div className="text-sm">
                                    <Link
                                        href={route('admin.orders.index', { status: 'pending' })}
                                        className="font-medium text-blue-600 hover:text-blue-500"
                                    >
                                        View pending
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Total Customers */}
                        <div className="bg-white overflow-hidden shadow rounded-lg">
                            <div className="p-5">
                                <div className="flex items-center">
                                    <div className="flex-shrink-0">
                                        <div className="w-8 h-8 bg-green-500 rounded-md flex items-center justify-center">
                                            <span className="text-white text-lg">👥</span>
                                        </div>
                                    </div>
                                    <div className="ml-5 w-0 flex-1">
                                        <dl>
                                            <dt className="text-sm font-medium text-gray-500 truncate">
                                                Total Customers
                                            </dt>
                                            <dd className="text-lg font-medium text-gray-900">
                                                {stats?.total_customers || 0}
                                            </dd>
                                        </dl>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-gray-50 px-5 py-3">
                                <div className="text-sm">
                                    <Link
                                        href={route('admin.customers.index')}
                                        className="font-medium text-blue-600 hover:text-blue-500"
                                    >
                                        View all customers
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Total Products */}
                        <div className="bg-white overflow-hidden shadow rounded-lg">
                            <div className="p-5">
                                <div className="flex items-center">
                                    <div className="flex-shrink-0">
                                        <div className="w-8 h-8 bg-purple-500 rounded-md flex items-center justify-center">
                                            <span className="text-white text-lg">📊</span>
                                        </div>
                                    </div>
                                    <div className="ml-5 w-0 flex-1">
                                        <dl>
                                            <dt className="text-sm font-medium text-gray-500 truncate">
                                                Total Products
                                            </dt>
                                            <dd className="text-lg font-medium text-gray-900">
                                                {stats?.total_products || 0}
                                            </dd>
                                        </dl>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-gray-50 px-5 py-3">
                                <div className="text-sm">
                                    <Link
                                        href={route('admin.products.index')}
                                        className="font-medium text-blue-600 hover:text-blue-500"
                                    >
                                        View all products
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Order Status Breakdown */}
                {stats?.order_status_breakdown && (
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
                        <div className="bg-white shadow rounded-lg">
                            <div className="px-6 py-4 border-b border-gray-200">
                                <h3 className="text-lg font-medium text-gray-900">Order Status Breakdown</h3>
                            </div>
                            <div className="p-6">
                                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                                    {Object.entries(stats.order_status_breakdown).map(([status, count]) => (
                                        <Link
                                            key={status}
                                            href={route('admin.orders.index', { status })}
                                            className="text-center p-4 rounded-lg bg-gray-50 hover:bg-gray-100"
                                        >
                                            <div className={`text-2xl font-bold text-${getStatusColor(status)}-600`}>
                                                {count}
                                            </div>
                                            <div className="text-sm text-gray-600 capitalize mt-1">
                                                {status}
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Recent Orders */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
                    <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
                            <div className="flex justify-between items-center">
                                <h3 className="text-lg leading-6 font-medium text-gray-900">
                                    Recent Orders
                                </h3>
                                <Link
                                    href={route('admin.orders.index')}
                                    className="text-sm text-blue-600 hover:text-blue-500"
                                >
                                    View all orders
                                </Link>
                            </div>
                        </div>
                        <div className="divide-y divide-gray-200">
                            {stats?.recent_orders?.map((order) => (
                                <div key={order.id} className="px-4 py-4 sm:px-6 hover:bg-gray-50">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center">
                                            <div className="ml-4">
                                                <div className="text-sm font-medium text-gray-900">
                                                    Order #{order.id}
                                                </div>
                                                <div className="text-sm text-gray-500">
                                                    {order.customer?.name} • {order.customer?.email}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-4">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                                order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                    order.status === 'processing' ? 'bg-blue-100 text-blue-800' :
                                                        order.status === 'shipped' ? 'bg-indigo-100 text-indigo-800' :
                                                            order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                                                                'bg-red-100 text-red-800'
                                            }`}>
                                                {order.status}
                                            </span>
                                            <div className="text-sm text-gray-900 font-medium">
                                                ${parseFloat(order.total_amount || 0).toFixed(2)}
                                            </div>
                                            <Link
                                                href={route('admin.orders.edit', order.id)}
                                                className="text-indigo-600 hover:text-indigo-900 text-sm font-medium"
                                            >
                                                View
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            )) || (
                                <div className="px-4 py-4 sm:px-6 text-center text-gray-500">
                                    No recent orders
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
