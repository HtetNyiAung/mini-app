// resources/js/Pages/Admin/Admins/Index.jsx

import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { usePermissions } from '@/Hooks/usePermissions';

export default function Index({ admins, roles, filters }) {
    const [showModal, setShowModal] = useState(false);
    const [editingAdmin, setEditingAdmin] = useState(null);
    const { can } = usePermissions();

    // auth access
    const { auth } = usePage().props || {};
    const currentUserId = auth?.user?.id;

    const { data, setData, post, put, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
        roles: [],
        status: 'active',
    });

    const submit = (e) => {
        e.preventDefault();
        if (editingAdmin) {
            put(route('admin.admins.update', editingAdmin.id), {
                onSuccess: () => {
                    setEditingAdmin(null);
                    setShowModal(false);
                    resetForm();
                },
            });
        } else {
            post(route('admin.admins.store'), {
                onSuccess: () => {
                    setShowModal(false);
                    resetForm();
                },
            });
        }
    };

    const resetForm = () => {
        reset();
        setData({
            name: '',
            email: '',
            password: '',
            password_confirmation: '',
            roles: [],
            status: 'active',
        });
    };

    const editAdmin = (admin) => {
        setEditingAdmin(admin);
        setData({
            name: admin.name,
            email: admin.email,
            password: '',
            password_confirmation: '',
            roles: admin.roles.map(role => role.id),
            status: admin.status,
        });
        setShowModal(true);
    };

    const openCreateModal = () => {
        setEditingAdmin(null);
        setShowModal(true);
        resetForm();
    };

    const canManageAdmins = can('admin.create') || can('admin.edit') || can('admin.delete');

    return (
        <AdminLayout>
            <Head title="Admin Users" />

            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-900">Admin Users</h1>
                {can('admin.create') && (
                    <button
                        onClick={openCreateModal}
                        className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                    >
                        Add Admin
                    </button>
                )}
            </div>

            {/* Admin List Table */}
            <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Name
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Email
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Roles
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Status
                        </th>
                        {canManageAdmins && (
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Actions
                            </th>
                        )}
                    </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                    {admins.data.map((admin) => (
                        <tr key={admin.id}>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <div className="text-sm font-medium text-gray-900">{admin.name}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <div className="text-sm text-gray-500">{admin.email}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex flex-wrap gap-1">
                                    {admin.roles.map(role => (
                                        <span
                                            key={role.id}
                                            className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                                                role.name === 'Super Admin'
                                                    ? 'bg-purple-100 text-purple-800 border border-purple-200'
                                                    : role.name === 'Admin'
                                                        ? 'bg-blue-100 text-blue-800 border border-blue-200'
                                                        : 'bg-green-100 text-green-800 border border-green-200'
                                            }`}
                                        >
                                            {role.name}
                                        </span>
                                    ))}
                                </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                    admin.status === 'active'
                                        ? 'bg-green-100 text-green-800'
                                        : 'bg-red-100 text-red-800'
                                }`}>
                                    {admin.status}
                                </span>
                            </td>
                            {canManageAdmins && (
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                                    {can('admin.edit') && (
                                        <button
                                            onClick={() => editAdmin(admin)}
                                            className="text-indigo-600 hover:text-indigo-900"
                                        >
                                            Edit
                                        </button>
                                    )}
                                    {can('admin.delete') && currentUserId !== admin.id && (
                                        <Link
                                            href={route('admin.admins.destroy', admin.id)}
                                            method="delete"
                                            as="button"
                                            className="text-red-600 hover:text-red-900"
                                            onClick={(e) => {
                                                if (!confirm('Are you sure you want to delete this admin?')) {
                                                    e.preventDefault();
                                                }
                                            }}
                                        >
                                            Delete
                                        </Link>
                                    )}
                                    {currentUserId === admin.id && (
                                        <span className="text-gray-400 text-xs">(Current User)</span>
                                    )}
                                </td>
                            )}
                        </tr>
                    ))}
                    </tbody>
                </table>

                {/* Empty State */}
                {admins.data.length === 0 && (
                    <div className="text-center py-12">
                        <div className="text-gray-400 text-6xl mb-4">👥</div>
                        <h3 className="text-lg font-medium text-gray-900 mb-2">No admin users found</h3>
                        <p className="text-gray-500">
                            {can('admin.create')
                                ? 'Get started by creating your first admin user.'
                                : 'No admin users available to display.'
                            }
                        </p>
                        {can('admin.create') && (
                            <button
                                onClick={openCreateModal}
                                className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                            >
                                Create Admin User
                            </button>
                        )}
                    </div>
                )}

                {/* Pagination */}
                {admins.links && admins.data.length > 0 && (
                    <div className="bg-white px-4 py-3 border-t border-gray-200 sm:px-6">
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
                            <div className="text-sm text-gray-700 mb-2 sm:mb-0">
                                Showing {admins.from} to {admins.to} of {admins.total} results
                            </div>
                            <div className="flex space-x-1">
                                {admins.links.map((link, index) => (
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

            {/* Create/Edit Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
                    <div className="relative top-20 mx-auto p-5 border w-full max-w-md shadow-lg rounded-md bg-white">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-medium text-gray-900">
                                {editingAdmin ? 'Edit Admin' : 'Create Admin'}
                            </h3>
                            <button
                                onClick={() => setShowModal(false)}
                                className="text-gray-400 hover:text-gray-600"
                            >
                                ✕
                            </button>
                        </div>

                        <form onSubmit={submit}>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Name *</label>
                                    <input
                                        type="text"
                                        required
                                        value={data.name}
                                        onChange={e => setData('name', e.target.value)}
                                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                                    />
                                    {errors.name && <div className="text-red-500 text-sm mt-1">{errors.name}</div>}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Email *</label>
                                    <input
                                        type="email"
                                        required
                                        value={data.email}
                                        onChange={e => setData('email', e.target.value)}
                                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                                    />
                                    {errors.email && <div className="text-red-500 text-sm mt-1">{errors.email}</div>}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700">
                                        Password {editingAdmin && '(leave blank to keep current)'}
                                        {!editingAdmin && ' *'}
                                    </label>
                                    <input
                                        type="password"
                                        required={!editingAdmin}
                                        value={data.password}
                                        onChange={e => setData('password', e.target.value)}
                                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                                    />
                                    {errors.password && <div className="text-red-500 text-sm mt-1">{errors.password}</div>}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700">
                                        Confirm Password {!editingAdmin && ' *'}
                                    </label>
                                    <input
                                        type="password"
                                        required={!editingAdmin}
                                        value={data.password_confirmation}
                                        onChange={e => setData('password_confirmation', e.target.value)}
                                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                                    />
                                </div>

                                {can('admin.edit') && (
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Roles *</label>
                                        <select
                                            multiple
                                            required
                                            value={data.roles}
                                            onChange={e => setData('roles', Array.from(e.target.selectedOptions, option => option.value))}
                                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                                            size="3"
                                        >
                                            {roles.map(role => (
                                                <option key={role.id} value={role.id}>
                                                    {role.name}
                                                </option>
                                            ))}
                                        </select>
                                        <p className="text-xs text-gray-500 mt-1">
                                            Hold Ctrl/Cmd to select multiple roles
                                        </p>
                                        {errors.roles && <div className="text-red-500 text-sm mt-1">{errors.roles}</div>}
                                    </div>
                                )}

                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Status *</label>
                                    <select
                                        value={data.status}
                                        onChange={e => setData('status', e.target.value)}
                                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                                    >
                                        <option value="active">Active</option>
                                        <option value="inactive">Inactive</option>
                                    </select>
                                </div>
                            </div>

                            <div className="mt-6 flex justify-end space-x-3">
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
                                >
                                    {processing ? 'Saving...' : (editingAdmin ? 'Update' : 'Create')}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
