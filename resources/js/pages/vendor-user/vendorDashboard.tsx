import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { Head } from '@inertiajs/react';

interface User {
    id: number;
    citizen_id: string;
    mobile: string;
    email?: string | null;
    nid?: string | null;
    role?: string | null;
    status?: number;
    created_at?: string;
    last_login?: string;
}

interface DashboardProps {
    user: User;
}

const breadcrumbs = [{ title: 'Dashboard', href: dashboard().url }];

export default function VendorDashboard({ user }: DashboardProps) {
    function formatDate(dateString?: string | null) {
        if (!dateString) return null;
        const date = new Date(dateString);
        return date.toLocaleString(undefined, {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="My Credentials" />

            <div className="flex flex-col gap-8 p-6">
                {/* Page Header */}
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-gray-100">
                            My Credentials
                        </h1>
                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                            Review and verify your registered SSO account
                            details below.
                        </p>
                    </div>
                </div>

                {/* User Info Card */}
                <div className="rounded-2xl border border-gray-200 bg-white/80 p-8 shadow-xl backdrop-blur-sm transition-all dark:border-gray-700 dark:bg-gray-900/80">
                    <dl className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2">
                        {[
                            { label: 'Citizen ID', value: user.citizen_id },
                            { label: 'Mobile', value: user.mobile },
                            { label: 'Email', value: user.email },
                            { label: 'NID', value: user.nid },
                            { label: 'Role', value: user.role },
                            { label: 'Created At', value: user.created_at },
                        ].map((field, idx) => (
                            <div key={idx}>
                                <dt className="text-sm font-semibold text-gray-600 dark:text-gray-300">
                                    {field.label}
                                </dt>
                                <dd className="mt-2 text-base font-medium text-gray-900 dark:text-gray-100">
                                    <dd className="mt-2 text-base font-medium text-gray-900 dark:text-gray-100">
                                        {field.value ? (
                                            field.label === 'Created At' ? (
                                                formatDate(field.value)
                                            ) : (
                                                field.value
                                            )
                                        ) : (
                                            <span className="text-gray-400 italic">
                                                N/A
                                            </span>
                                        )}
                                    </dd>
                                </dd>
                            </div>
                        ))}

                        {/* Account Status */}
                        <div>
                            <dt className="text-sm font-semibold text-gray-600 dark:text-gray-300">
                                Account Status
                            </dt>
                            <dd className="mt-2">
                                {user.status === 1 ? (
                                    <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800 dark:bg-green-900 dark:text-green-100">
                                        <span className="h-2 w-2 animate-pulse rounded-full bg-green-500"></span>
                                        Active
                                    </span>
                                ) : (
                                    <span className="inline-flex items-center gap-2 rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-800 dark:bg-red-900 dark:text-red-100">
                                        <span className="h-2 w-2 rounded-full bg-red-500"></span>
                                        Inactive
                                    </span>
                                )}
                            </dd>
                        </div>
                    </dl>
                </div>
            </div>
        </AppLayout>
    );
}
