'use client';

import { Sidebar } from '@/components/Sidebar';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useStore } from '@/lib/store';
import { useEffect } from 'react';
import { Search, Bell, ChevronDown, Menu } from 'lucide-react';
import { Input } from '@/components/ui/input';

export default function DashboardLayout({ children }) {
    const { user, setSidebarOpen } = useStore();
    return (
        <div className="min-h-screen flex bg-background text-foreground transition-colors duration-300">
            {/* Sidebar Navigation */}
            <Sidebar />

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
                {/* Top Header */}
                <header className="h-20 flex items-center justify-between px-4 md:px-8 border-b border-border/40 bg-card/30 backdrop-blur-md z-10 w-full">
                    {/* Left: Mobile Menu Toggle & Search Bar */}
                    <div className="flex items-center gap-4 flex-1">
                        <button
                            className="lg:hidden p-2 -ml-2 text-muted-foreground hover:text-foreground"
                            onClick={() => setSidebarOpen(true)}
                        >
                            <Menu className="w-6 h-6" />
                        </button>

                        <div className="relative w-full max-w-sm hidden md:block">
                            <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                            <Input
                                placeholder="Apa yang Anda cari?"
                                className="bg-muted/50 border border-border/40 rounded-2xl pl-10 pr-4 h-10 w-full focus-visible:ring-1"
                            />
                        </div>
                    </div>

                    {/* Right: Actions & User Profile */}
                    <div className="flex items-center gap-6 ml-auto">
                        <ThemeToggle />

                        <button className="relative p-2 text-muted-foreground hover:text-foreground transition-colors hover:bg-muted/50 rounded-full">
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full"></span>
                        </button>

                        <div className="h-6 w-px bg-border/40 hidden sm:block"></div>

                        <button className="flex items-center gap-3 text-left hover:opacity-80 transition-opacity">
                            <img
                                src={
                                    user?.avatar ||
                                    `https://ui-avatars.com/api/?name=${user?.full_name || 'User'}&background=random`
                                }
                                alt={user?.full_name || 'User'}
                                className="w-9 h-9 rounded-xl border-2 border-primary/20 object-cover"
                            />
                            <div className="hidden sm:flex flex-col">
                                <span className="text-sm font-bold text-foreground leading-tight">
                                    {user?.full_name || 'Memuat...'}
                                </span>
                                <span className="text-[11px] font-medium text-muted-foreground">
                                    {user?.account_number || 'Memuat...'}
                                </span>
                            </div>
                            <ChevronDown className="w-4 h-4 text-muted-foreground hidden sm:block ml-1" />
                        </button>
                    </div>
                </header>

                {/* Dashboard Page Content */}
                <div className="flex-1 overflow-y-auto p-4 md:p-8">
                    <div className="max-w-7xl mx-auto w-full">{children}</div>
                </div>
            </main>
        </div>
    );
}
