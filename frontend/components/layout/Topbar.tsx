'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import {
    Bell,
    ChevronDown,
    User,
    Settings,
    CreditCard,
    LogOut,
} from 'lucide-react';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import * as Avatar from '@radix-ui/react-avatar';

interface TopbarProps {
    user?: {
        name: string;
        email: string;
        avatar?: string;
    };
}

export function Topbar({ user }: TopbarProps) {
    const router = useRouter();
    const [hasNotifications] = useState(true);

    const handleLogout = () => {
        localStorage.removeItem('token');
        toast.success('Logged out successfully');
        router.push('/login');
    };

    return (
        <header className="fixed top-0 left-64 right-0 z-30 h-16 border-b border-border bg-onyx-900/50 backdrop-blur-xl">
            <div className="flex h-full items-center justify-between px-6">
                {/* Page title area - will be filled by page content */}
                <div />

                {/* Right side */}
                <div className="flex items-center gap-4">
                    {/* Notifications */}
                    <button
                        onClick={() => toast.info('No new notifications')}
                        className="relative p-2 rounded-lg hover:bg-secondary transition-colors"
                    >
                        <Bell className="h-5 w-5 text-muted-foreground" />
                        {hasNotifications && (
                            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-error" />
                        )}
                    </button>

                    {/* User dropdown */}
                    <DropdownMenu.Root>
                        <DropdownMenu.Trigger asChild>
                            <button className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-secondary transition-colors">
                                <Avatar.Root className="h-8 w-8 rounded-full overflow-hidden">
                                    <Avatar.Image
                                        src={user?.avatar}
                                        alt={user?.name || 'User'}
                                        className="h-full w-full object-cover"
                                    />
                                    <Avatar.Fallback className="flex h-full w-full items-center justify-center bg-primary text-primary-foreground text-sm font-medium">
                                        {user?.name?.charAt(0).toUpperCase() || 'D'}
                                    </Avatar.Fallback>
                                </Avatar.Root>
                                <div className="hidden sm:block text-left">
                                    <div className="text-sm font-medium text-white">
                                        {user?.name || 'Demo Student'}
                                    </div>
                                    <div className="text-xs text-muted-foreground">
                                        {user?.email || 'demo@onyx-ai.com'}
                                    </div>
                                </div>
                                <ChevronDown className="h-4 w-4 text-muted-foreground" />
                            </button>
                        </DropdownMenu.Trigger>

                        <DropdownMenu.Portal>
                            <DropdownMenu.Content
                                className="min-w-[200px] rounded-xl border border-border bg-card p-2 shadow-lg animate-in"
                                align="end"
                                sideOffset={8}
                            >
                                <DropdownMenu.Item asChild>
                                    <Link
                                        href="/profile"
                                        className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm outline-none hover:bg-secondary cursor-pointer"
                                    >
                                        <User className="h-4 w-4" />
                                        <span>Profile</span>
                                    </Link>
                                </DropdownMenu.Item>
                                <DropdownMenu.Item asChild>
                                    <Link
                                        href="/settings"
                                        className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm outline-none hover:bg-secondary cursor-pointer"
                                    >
                                        <Settings className="h-4 w-4" />
                                        <span>Settings</span>
                                    </Link>
                                </DropdownMenu.Item>
                                <DropdownMenu.Item asChild>
                                    <Link
                                        href="/billing"
                                        className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm outline-none hover:bg-secondary cursor-pointer"
                                    >
                                        <CreditCard className="h-4 w-4" />
                                        <span>Billing</span>
                                    </Link>
                                </DropdownMenu.Item>

                                <DropdownMenu.Separator className="my-2 h-px bg-border" />

                                <DropdownMenu.Item
                                    onClick={handleLogout}
                                    className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm outline-none hover:bg-error/10 text-error cursor-pointer"
                                >
                                    <LogOut className="h-4 w-4" />
                                    <span>Logout</span>
                                </DropdownMenu.Item>
                            </DropdownMenu.Content>
                        </DropdownMenu.Portal>
                    </DropdownMenu.Root>
                </div>
            </div>
        </header>
    );
}
