'use client';

import { Sidebar } from '@/components/layout/Sidebar';
import { Topbar } from '@/components/layout/Topbar';
import { HistoryProvider } from '@/lib/history-context';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    // In production, get user from session
    const user = {
        name: 'Demo Student',
        email: 'demo@onyx-ai.com',
        avatar: undefined,
    };

    return (
        <HistoryProvider>
            <div className="min-h-screen bg-onyx-950">
                <Sidebar isAdmin={true} />
                <Topbar user={user} />
                <main className="pl-64 pt-16">
                    <div className="p-6">{children}</div>
                </main>
            </div>
        </HistoryProvider>
    );
}
