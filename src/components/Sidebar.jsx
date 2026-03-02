'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import { useStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import {
    LayoutDashboard,
    ArrowLeftRight,
    LineChart,
    LogOut,
    HelpCircle,
} from 'lucide-react';

const MENU_ITEMS = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Transaction', href: '/transactions', icon: ArrowLeftRight },
    { name: 'Exchange Rates', href: '/exchange', icon: LineChart },
];

export function Sidebar() {
    const pathname = usePathname();
    const router = useRouter();
    const { setTheme } = useTheme();
    const user = useStore((state) => state.user);

    return (
        <aside className="w-64 border-r border-border/40 bg-sidebar flex flex-col transition-colors duration-300">
            {/* Logo Section */}
            <div className="h-20 flex items-center px-6 border-b border-border/40">
                <Link href="/" className="flex items-center gap-3">
                    <img
                        src="/logonv.svg"
                        alt="Nova Wallet"
                        className="h-8 w-8"
                    />
                    <span className="font-display font-semibold text-xl tracking-tight text-foreground">
                        Nova Vault
                    </span>
                </Link>
            </div>

            {/* User Profile Summary */}
            <div className="p-6 pb-2">
                <div className="flex items-center gap-3 py-2">
                    <img
                        src={user?.avatar || 'https://i.pravatar.cc/150'}
                        alt={user?.fullName || 'User'}
                        className="w-10 h-10 rounded-full border-2 border-primary/20"
                    />
                    <div className="flex flex-col">
                        <span className="text-sm font-semibold text-foreground truncate w-32">
                            {user?.fullName || 'Guest'}
                        </span>
                        <span className="text-xs text-muted-foreground truncate w-32">
                            {user?.phone || '-'}
                        </span>
                    </div>
                </div>
            </div>

            {/* Navigation Menu */}
            <nav className="flex-1 px-4 py-6 space-y-1">
                {MENU_ITEMS.map((item) => {
                    const isActive = pathname === item.href;
                    const Icon = item.icon;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                'flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200',
                                isActive
                                    ? 'bg-primary text-primary-foreground shadow-md shadow-primary/25'
                                    : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                            )}
                        >
                            <Icon
                                className={cn(
                                    'w-5 h-5',
                                    isActive
                                        ? 'text-primary-foreground'
                                        : 'text-muted-foreground',
                                )}
                            />
                            {item.name}
                        </Link>
                    );
                })}
            </nav>

            {/* Bottom Actions */}
            <div className="p-4 border-t border-border/40 space-y-1">
                <button className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors w-full text-left">
                    <HelpCircle className="w-5 h-5" />
                    Help & Support
                </button>
                <button
                    onClick={() => {
                        setTheme('dark');
                        router.push('/login');
                    }}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors w-full text-left"
                >
                    <LogOut className="w-5 h-5" />
                    Log Out
                </button>
            </div>
        </aside>
    );
}
