// resources/js/Components/PermissionButton.jsx
import { Link } from '@inertiajs/react'
import { usePermissions } from '@/Hooks/usePermissions'

export function CreateButton({ href, label, permission, ...props }) {
    const { can } = usePermissions()

    if (!can(permission)) return null

    return (
        <Link
            href={href}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
            {...props}
        >
            {label}
        </Link>
    )
}

export function EditButton({ href, permission, ...props }) {
    const { can } = usePermissions()

    if (!can(permission)) return null

    return (
        <Link
            href={href}
            className="text-indigo-600 hover:text-indigo-900"
            {...props}
        >
            Edit
        </Link>
    )
}

export function DeleteButton({ onClick, permission, ...props }) {
    const { can } = usePermissions()

    if (!can(permission)) return null

    return (
        <button
            onClick={onClick}
            className="text-red-600 hover:text-red-900"
            {...props}
        >
            Delete
        </button>
    )
}
