// resources/js/Pages/Admin/Orders/Create.jsx

import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { useState, useEffect } from 'react';

export default function Create({ customers, products }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        customer_id: '',
        shipping_address: '',
        payment_method: 'COD',
        items: [{ product_id: '', quantity: 1 }],
    });

    const [selectedProducts, setSelectedProducts] = useState({});
    const [subtotal, setSubtotal] = useState(0);

    // Calculate subtotal when items change
    useEffect(() => {
        const total = data.items.reduce((sum, item) => {
            const product = selectedProducts[item.product_id];
            if (product) {
                return sum + (product.price * item.quantity);
            }
            return sum;
        }, 0);
        setSubtotal(total);
    }, [data.items, selectedProducts]);

    const addItem = () => {
        setData('items', [...data.items, { product_id: '', quantity: 1 }]);
    };

    const removeItem = (index) => {
        if (data.items.length > 1) {
            const newItems = data.items.filter((_, i) => i !== index);
            setData('items', newItems);

            // Remove from selected products
            const removedProductId = data.items[index].product_id;
            if (removedProductId) {
                const newSelected = { ...selectedProducts };
                delete newSelected[removedProductId];
                setSelectedProducts(newSelected);
            }
        }
    };

    const updateItem = (index, field, value) => {
        const newItems = [...data.items];
        newItems[index][field] = value;
        setData('items', newItems);

        // Update selected products
        if (field === 'product_id') {
            const product = products.find(p => p.id == value);
            if (product) {
                setSelectedProducts(prev => ({
                    ...prev,
                    [value]: product
                }));
            }
        }
    };

    const getAvailableStock = (productId) => {
        const product = products.find(p => p.id == productId);
        return product ? product.stock_quantity : 0;
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('admin.orders.store'));
    };

    return (
        <AdminLayout>
            <Head title="Create New Order" />

            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-900">Create New Order</h1>
                <Link
                    href={route('admin.orders.index')}
                    className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-300"
                >
                    Back to Orders
                </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Order Form */}
                <div className="lg:col-span-2">
                    <div className="bg-white shadow rounded-lg">
                        <div className="px-6 py-4 border-b border-gray-200">
                            <h3 className="text-lg font-medium text-gray-900">Order Details</h3>
                        </div>
                        <div className="p-6">
                            <form onSubmit={submit}>
                                {/* Customer Selection */}
                                <div className="mb-6">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Customer *
                                    </label>
                                    <select
                                        value={data.customer_id}
                                        onChange={(e) => setData('customer_id', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                        required
                                    >
                                        <option value="">Select a customer</option>
                                        {customers.map((customer) => (
                                            <option key={customer.id} value={customer.id}>
                                                {customer.name} - {customer.email}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.customer_id && (
                                        <p className="mt-1 text-sm text-red-600">{errors.customer_id}</p>
                                    )}
                                </div>

                                {/* Shipping Address */}
                                <div className="mb-6">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Shipping Address *
                                    </label>
                                    <textarea
                                        value={data.shipping_address}
                                        onChange={(e) => setData('shipping_address', e.target.value)}
                                        rows="4"
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                        placeholder="Enter complete shipping address..."
                                        required
                                    />
                                    {errors.shipping_address && (
                                        <p className="mt-1 text-sm text-red-600">{errors.shipping_address}</p>
                                    )}
                                </div>

                                {/* Order Items */}
                                <div className="mb-6">
                                    <div className="flex justify-between items-center mb-4">
                                        <label className="block text-sm font-medium text-gray-700">
                                            Order Items *
                                        </label>
                                        <button
                                            type="button"
                                            onClick={addItem}
                                            className="bg-green-600 text-white px-3 py-1 rounded-md text-sm font-medium hover:bg-green-700"
                                        >
                                            Add Item
                                        </button>
                                    </div>

                                    {data.items.map((item, index) => (
                                        <div key={index} className="flex items-end space-x-4 mb-4 p-4 border border-gray-200 rounded-lg">
                                            <div className="flex-1">
                                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                                    Product
                                                </label>
                                                <select
                                                    value={item.product_id}
                                                    onChange={(e) => updateItem(index, 'product_id', e.target.value)}
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                                    required
                                                >
                                                    <option value="">Select a product</option>
                                                    {products.map((product) => (
                                                        <option
                                                            key={product.id}
                                                            value={product.id}
                                                            disabled={product.stock_quantity === 0}
                                                        >
                                                            {product.name} - ${product.price}
                                                            {product.stock_quantity === 0 ? ' (Out of Stock)' : ` (Stock: ${product.stock_quantity})`}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>

                                            <div className="w-32">
                                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                                    Quantity
                                                </label>
                                                <input
                                                    type="number"
                                                    min="1"
                                                    max={item.product_id ? getAvailableStock(item.product_id) : 0}
                                                    value={item.quantity}
                                                    onChange={(e) => updateItem(index, 'quantity', parseInt(e.target.value) || 1)}
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                                    required
                                                />
                                            </div>

                                            <div className="w-20">
                                                <button
                                                    type="button"
                                                    onClick={() => removeItem(index)}
                                                    disabled={data.items.length === 1}
                                                    className="w-full bg-red-600 text-white px-3 py-2 rounded-md text-sm font-medium hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                        </div>
                                    ))}

                                    {errors.items && (
                                        <p className="mt-1 text-sm text-red-600">{errors.items}</p>
                                    )}
                                </div>

                                {/* Payment Method */}
                                <div className="mb-6">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Payment Method
                                    </label>
                                    <select
                                        value={data.payment_method}
                                        onChange={(e) => setData('payment_method', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                    >
                                        <option value="COD">Cash on Delivery (COD)</option>
                                    </select>
                                </div>

                                <div className="flex justify-end space-x-3">
                                    <Link
                                        href={route('admin.orders.index')}
                                        className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-300"
                                    >
                                        Cancel
                                    </Link>
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 disabled:opacity-50"
                                    >
                                        {processing ? 'Creating Order...' : 'Create Order'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>

                {/* Order Summary */}
                <div className="space-y-6">
                    {/* Order Summary Card */}
                    <div className="bg-white shadow rounded-lg">
                        <div className="px-6 py-4 border-b border-gray-200">
                            <h3 className="text-lg font-medium text-gray-900">Order Summary</h3>
                        </div>
                        <div className="p-6">
                            <div className="space-y-3">
                                {/* Selected Items */}
                                {data.items.filter(item => item.product_id).map((item, index) => {
                                    const product = selectedProducts[item.product_id];
                                    if (!product) return null;

                                    return (
                                        <div key={index} className="flex justify-between text-sm">
                                            <div>
                                                <div className="font-medium">{product.name}</div>
                                                <div className="text-gray-500">
                                                    ${product.price} × {item.quantity}
                                                </div>
                                            </div>
                                            <div className="font-medium">
                                                ${(product.price * item.quantity).toFixed(2)}
                                            </div>
                                        </div>
                                    );
                                })}

                                {/* Subtotal */}
                                <div className="flex justify-between text-lg font-bold pt-3 border-t border-gray-200">
                                    <span>Total:</span>
                                    <span>${subtotal.toFixed(2)}</span>
                                </div>

                                {/* Customer Info */}
                                {data.customer_id && (
                                    <div className="pt-3 border-t border-gray-200">
                                        <div className="text-sm text-gray-600 mb-2">Customer:</div>
                                        <div className="text-sm font-medium">
                                            {customers.find(c => c.id == data.customer_id)?.name}
                                        </div>
                                        <div className="text-sm text-gray-500">
                                            {customers.find(c => c.id == data.customer_id)?.email}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Help Card */}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <h4 className="text-sm font-medium text-blue-800 mb-2">Creating Manual Orders</h4>
                        <ul className="text-xs text-blue-700 space-y-1">
                            <li>• Select a customer from the list</li>
                            <li>• Add products with quantities</li>
                            <li>• Enter shipping address</li>
                            <li>• Stock will be automatically updated</li>
                            <li>• Order will be created as "pending"</li>
                        </ul>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
