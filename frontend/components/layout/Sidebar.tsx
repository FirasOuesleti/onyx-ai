'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { clsx } from 'clsx';
import { toast } from 'sonner';
import {
    Home,
    BookOpen,
    Hammer,
    History,
    FolderKanban,
    Users,
    Settings,
    Sparkles,
    LogOut,
} from 'lucide-react';

const navigation = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Study', href: '/study', icon: BookOpen },
    { name: 'Builder', href: '/builder', icon: Hammer },
    { name: 'History', href: '/history', icon: History },
    { name: 'Projects', href: '/projects', icon: FolderKanban },
];

const adminNavigation = [
    { name: 'Admin Panel', href: '/admin', icon: Settings },
];

interface SidebarProps {
    isAdmin?: boolean;
}

export function Sidebar({ isAdmin = false }: SidebarProps) {
    const pathname = usePathname();
    const router = useRouter();

    const handleLogout = () => {
        // Clear local storage
        localStorage.removeItem('token');
        // Show toast
        toast.success('Logged out successfully');
        // Redirect to login
        router.push('/login');
    };

    return (
        <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-border bg-onyx-900/50 backdrop-blur-xl">
            <div className="flex h-full flex-col">
                {/* Logo */}
                <Link href="/" className="flex h-16 items-center gap-2 border-b border-border px-6">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent-purple flex items-center justify-center">
                        <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xl font-bold gradient-text">Onyx AI</span>
                </Link>

                {/* Navigation */}
                <nav className="flex-1 space-y-1 px-3 py-4 scrollbar-thin overflow-y-auto">
                    <div className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Main
                    </div>
                    {navigation.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={clsx(
                                    isActive ? 'nav-item-active' : 'nav-item'
                                )}
                            >
                                <item.icon className="h-5 w-5" />
                                <span>{item.name}</span>
                            </Link>
                        );
                    })}

                    {/* Community link */}
                    <a
                        href="https://discord.gg/onyx-ai"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="nav-item"
                    >
                        <Users className="h-5 w-5" />
                        <span>Community</span>
                        <span className="ml-auto text-xs text-muted-foreground">↗</span>
                    </a>

                    {/* Admin section */}
                    {isAdmin && (
                        <>
                            <div className="my-4 border-t border-border" />
                            <div className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                Admin
                            </div>
                            {adminNavigation.map((item) => {
                                const isActive = pathname === item.href;
                                return (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        className={clsx(
                                            isActive ? 'nav-item-active' : 'nav-item'
                                        )}
                                    >
                                        <item.icon className="h-5 w-5" />
                                        <span>{item.name}</span>
                                    </Link>
                                );
                            })}
                        </>
                    )}
                </nav>

                {/* Bottom section */}
                <div className="border-t border-border p-4">
                    <button
                        onClick={handleLogout}
                        className="nav-item w-full text-error hover:text-error hover:bg-error/10"
                    >
                        <LogOut className="h-5 w-5" />
                        <span>Logout</span>
                    </button>
                </div>
            </div>
        </aside>
    );
}
