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
    X,
} from 'lucide-react';

const MENU_ITEMS = [
    { name: 'Beranda', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Transaksi', href: '/transactions', icon: ArrowLeftRight },
    { name: 'Kurs Mata Uang', href: '/exchange', icon: LineChart },
];

export function Sidebar() {
    const pathname = usePathname();
    const router = useRouter();
    const { setTheme } = useTheme();
    const { user, isSidebarOpen, setSidebarOpen } = useStore();

    return (
        <>
            {/* Backdrop for Mobile */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            <aside
                className={cn(
                    'fixed lg:static inset-y-0 left-0 w-64 border-r border-border/40 bg-white dark:bg-black flex flex-col transition-all duration-300 z-50',
                    isSidebarOpen
                        ? 'translate-x-0'
                        : '-translate-x-full lg:translate-x-0',
                )}
            >
                {/* Logo Section */}
                <div className="h-20 flex items-center justify-between px-6">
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

                    {/* Mobile Close Button */}
                    <button
                        className="lg:hidden p-2 text-muted-foreground hover:text-foreground"
                        onClick={() => setSidebarOpen(false)}
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Navigation Menu */}
                <nav className="flex-1 px-4 py-8 space-y-6">
                    <div>
                        <p className="px-4 text-[11px] font-bold tracking-widest text-muted-foreground uppercase mb-3">
                            Menu Utama
                        </p>
                        <div className="space-y-1">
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
                                                ? 'bg-primary/10 text-primary font-semibold'
                                                : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground',
                                        )}
                                    >
                                        <Icon
                                            className={cn(
                                                'w-5 h-5',
                                                isActive
                                                    ? 'text-primary'
                                                    : 'text-muted-foreground',
                                            )}
                                        />
                                        {item.name}
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                </nav>

                {/* Bottom Actions */}
                <div className="px-4 py-6">
                    <p className="px-4 text-[11px] font-bold tracking-widest text-muted-foreground uppercase mb-3">
                        Preferensi
                    </p>
                    <div className="space-y-1">
                        <button className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-muted-foreground hover:bg-muted/50 hover:text-foreground transition-colors w-full text-left">
                            <HelpCircle className="w-5 h-5" />
                            Pusat Bantuan
                        </button>
                        <button className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-muted-foreground hover:bg-muted/50 hover:text-foreground transition-colors w-full text-left">
                            <LayoutDashboard className="w-5 h-5" />
                            Pengaturan
                        </button>
                        <button
                            onClick={async () => {
                                try {
                                    const { logout } = useStore.getState();
                                    await logout();
                                    setTheme('dark');
                                    router.push('/login');
                                } catch (error) {
                                    console.error('Logout error:', error);
                                }
                            }}
                            className="flex items-center gap-3 px-4 py-3 mt-4 rounded-xl text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors w-full text-left cursor-pointer hover:bg-red-500"
                        >
                            <LogOut className="w-5 h-5 " />
                            Keluar
                        </button>
                    </div>
                </div>
            </aside>
        </>
    );
}
