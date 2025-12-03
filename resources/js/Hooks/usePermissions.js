import { usePage } from '@inertiajs/react';

export function usePermissions() {
    const page = usePage();

    const safeAuth = page.props?.auth || {};
    const safeUser = safeAuth?.user || { permissions: [], roles: [] };

    const can = (permission) => {
        return safeUser?.permissions?.includes(permission);
    };

    // Check any in array
    const canAny = (permissions = []) => {
        return permissions.some(p => safeUser?.permissions?.includes(p));
    };

    return {
        can,
        canAny,
        safeAuth,
        safeUser,
    };
}
