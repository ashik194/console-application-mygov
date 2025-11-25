
import Pagination from '@/components/ui/common/Pagination';
import StatusToggle from '@/components/ui/common/StatusToggle';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { Head, router, usePage } from '@inertiajs/react';
import { useState } from 'react';

interface User {
    id: number;
    citizen_id: string;
    mobile: string;
    email?: string | null;
    nid?: string | null;
    role?: string | null;
    status?: number;
}

interface UserList {
    current_page: number;
    last_page: number;
    from?: number;
    data: User[];
    next_page_url?: string | null;
    prev_page_url?: string | null;
}

interface DashboardProps {
    userList: UserList;
}

const breadcrumbs = [{ title: 'Dashboard', href: dashboard().url }];

export default function Dashboard({ userList }: DashboardProps) {
    const [page, setPage] = useState<number>(userList.current_page);
    const [users, setUsers] = useState<User[]>(userList.data);
    

    const handlePageChange = (newPage: number) => {
        if (newPage < 1 || newPage > userList.last_page) return;
        router.get('/dashboard', { page: newPage }, { preserveScroll: true });
        setPage(newPage);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />

            <div className="flex flex-col gap-8 p-6">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
                        SSO User Details
                    </h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        Overview of all registered SSO users
                    </p>
                </div>

                <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-lg dark:border-gray-700 dark:bg-gray-900">
                    <table className="min-w-full border-collapse text-sm">
                        <thead className="bg-gray-50 dark:bg-gray-800">
                            <tr>
                                <th className="px-6 py-3 text-left font-semibold text-gray-600 dark:text-gray-300">
                                    #
                                </th>
                                <th className="px-6 py-3 text-left font-semibold text-gray-600 dark:text-gray-300">
                                    Citizen ID
                                </th>
                                <th className="px-6 py-3 text-left font-semibold text-gray-600 dark:text-gray-300">
                                    Mobile
                                </th>
                                <th className="px-6 py-3 text-left font-semibold text-gray-600 dark:text-gray-300">
                                    Email
                                </th>
                                <th className="px-6 py-3 text-left font-semibold text-gray-600 dark:text-gray-300">
                                    NID
                                </th>
                                <th className="px-6 py-3 text-left font-semibold text-gray-600 dark:text-gray-300">
                                    Role
                                </th>
                                <th className="px-6 py-3 text-left font-semibold text-gray-600 dark:text-gray-300">
                                    Status
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white dark:bg-gray-900">
                            {users.length > 0 ? (
                                users.map((user, index) => (
                                    <tr
                                        key={user.id}
                                        className="cursor-pointer transition hover:bg-gray-50 dark:hover:bg-gray-800"
                                    >
                                        <td className="border-b border-gray-200 px-6 py-4 font-medium text-gray-700 dark:border-gray-700 dark:text-gray-200">
                                            {(userList.from ?? 1) + index}
                                        </td>
                                        <td className="border-b border-gray-200 px-6 py-4 text-gray-700 dark:border-gray-700 dark:text-gray-200">
                                            {user.citizen_id}
                                        </td>
                                        <td className="border-b border-gray-200 px-6 py-4 text-gray-700 dark:border-gray-700 dark:text-gray-200">
                                            {user.mobile}
                                        </td>
                                        <td className="border-b border-gray-200 px-6 py-4 text-gray-700 dark:border-gray-700 dark:text-gray-200 max-w-[200px] break-words">
                                            {user.email ?? (
                                                <span className="text-gray-400 italic">
                                                    N/A
                                                </span>
                                            )}
                                        </td>
                                        <td className="border-b border-gray-200 px-6 py-4 text-gray-700 dark:border-gray-700 dark:text-gray-200">
                                            {user.nid ?? (
                                                <span className="text-gray-400 italic">
                                                    N/A
                                                </span>
                                            )}
                                        </td>
                                        <td className="border-b border-gray-200 px-6 py-4 text-gray-700 dark:border-gray-700 dark:text-gray-200">
                                            {user.role ?? (
                                                <span className="text-gray-400 italic">
                                                    N/A
                                                </span>
                                            )}
                                        </td>
                                        <td className="border-b border-gray-200 px-6 py-4 text-gray-700 dark:border-gray-700 dark:text-gray-200">
                                            <StatusToggle
                                                userId={user.id}
                                                initialStatus={user.status}
                                                url={`/admin/users/${user.id}/status`}
                                            />
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td
                                        colSpan={7}
                                        className="py-6 text-center text-gray-500 dark:text-gray-400"
                                    >
                                        No users found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <Pagination
                    currentPage={page}
                    lastPage={userList.last_page}
                    hasNextPage={!!userList.next_page_url}
                    hasPrevPage={!!userList.prev_page_url}
                    onPageChange={handlePageChange}
                />
            </div>
        </AppLayout>
    );
}
