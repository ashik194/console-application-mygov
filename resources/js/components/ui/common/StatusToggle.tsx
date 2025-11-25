import { router } from '@inertiajs/react';
import { useState } from 'react';

interface UserStatusToggleProps {
    userId: number;
    initialStatus?: number;
    url?: string | URL;
}

export default function StatusToggle({ initialStatus = 0, url }: UserStatusToggleProps) {
    const [status, setStatus] = useState<number>(initialStatus);

    const toggleStatus = () => {
        const newStatus = status === 1 ? 0 : 1;
        setStatus(newStatus);

        router.put(url, { status: newStatus }, { preserveScroll: true });
    };

    return (
        <button
            onClick={toggleStatus}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 focus:outline-none cursor-pointer ${
                status === 1 ? 'bg-green-500' : 'bg-red-300'
            }`}
        >
            <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300 ${
                    status === 1 ? 'translate-x-6' : 'translate-x-1'
                }`}
            />
        </button>
    );
}
