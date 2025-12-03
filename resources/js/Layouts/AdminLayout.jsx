// resources/js/Layouts/AdminLayout.jsx
import { useState, useEffect } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { usePermissions } from '@/Hooks/usePermissions';
import { PERMISSIONS } from '@/Constants/Permissions';

export default function AdminLayout({ children }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const { flash } = usePage().props;
    const { can, safeUser, safeAuth } = usePermissions();

    // Safe user data with fallbacks
    const userName = safeUser?.name || 'User';
    const userPermissions = safeUser?.permissions || [];

    // Permission-based navigation
    const navigation = [
        {
            name: 'Dashboard',
            href: route('admin.dashboard'),
            icon: '📊',
            // Always show dashboard
        },
        {
            name: 'Admins',
            href: route('admin.admins.index'),
            icon: '👥',
            permission: PERMISSIONS.ADMIN.VIEW
        },
        {
            name: 'Customers',
            href: route('admin.customers.index'),
            icon: '👤',
            permission: PERMISSIONS.CUSTOMER.VIEW
        },
        {
            name: 'Categories',
            href: route('admin.categories.index'),
            icon: '📁',
            permission: PERMISSIONS.CATEGORY.VIEW
        },
        {
            name: 'Products',
            href: route('admin.products.index'),
            icon: '📦',
            permission: PERMISSIONS.PRODUCT.VIEW
        },
        {
            name: 'Orders',
            href: route('admin.orders.index'),
            icon: '🛒',
            permission: PERMISSIONS.ORDER.VIEW
        },
    ];

    // Filter navigation based on permissions
    const filteredNavigation = navigation.filter(item =>
        !item.permission || can(item.permission)
    );

    // Show alert for flash messages
    useEffect(() => {
        if (flash?.success) {
            alert(`✅ Success: ${flash.success}`);
        }
        if (flash?.error) {
            alert(`❌ Error: ${flash.error}`);
        }
    }, [flash]);

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Sidebar */}
            <div className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0">
                <div className="flex-1 flex flex-col min-h-0 bg-gray-800">
                    <div className="flex items-center h-16 flex-shrink-0 px-4 bg-gray-900">
                        <h1 className="text-white text-xl font-bold">Admin Panel</h1>
                    </div>
                    <div className="flex-1 flex flex-col overflow-y-auto">
                        <nav className="flex-1 px-2 py-4 space-y-1">
                            {filteredNavigation.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className="text-gray-300 hover:bg-gray-700 hover:text-white group flex items-center px-2 py-2 text-sm font-medium rounded-md"
                                >
                                    <span className="mr-3 text-lg">{item.icon}</span>
                                    {item.name}
                                </Link>
                            ))}
                        </nav>
                    </div>
                </div>
            </div>

            {/* Main content */}
            <div className="md:pl-64 flex flex-col">
                <div className="sticky top-0 z-10 flex-shrink-0 flex h-16 bg-white shadow">
                    <div className="flex-1 px-4 flex justify-between">
                        <div className="flex-1 flex">
                            {/* Search bar can go here */}
                        </div>
                        <div className="ml-4 flex items-center md:ml-6 space-x-4">
                            <span className="text-gray-700 mr-4">
                                Welcome, {userName}
                            </span>

                            {/* Show admin management link only if user has permission */}
                            {can(PERMISSIONS.ADMIN.VIEW) && (
                                <Link
                                    href={route('admin.admins.index')}
                                    className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
                                >
                                    Manage Admins
                                </Link>
                            )}

                            <Link
                                href={route('admin.logout')}
                                method="post"
                                as="button"
                                className="bg-gray-800 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-700"
                            >
                                Logout
                            </Link>
                        </div>
                    </div>
                </div>

                <main className="flex-1">
                    <div className="py-6">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
                            {children}
                        </div>
                    </div>
                </main>

                {/* Floating Action Button for Create Order - Only show if user has permission */}
                {can(PERMISSIONS.ORDER.CREATE) && (
                    <div className="fixed bottom-6 right-6 z-50">
                        <Link
                            href={route('admin.orders.create')}
                            className="bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 flex items-center justify-center transition-all duration-200 hover:scale-110"
                            title="Create New Order"
                        >
                            <span className="text-xl">➕</span>
                            <span className="ml-2 font-medium hidden sm:inline">Create Order</span>
                        </Link>
                    </div>
                )}

            </div>
        </div>
    );
}
