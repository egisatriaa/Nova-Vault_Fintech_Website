import { Sidebar } from '@/components/Sidebar';
import { ThemeToggle } from '@/components/ThemeToggle';

export default function DashboardLayout({ children }) {
    return (
        <div className="min-h-screen flex bg-background text-foreground transition-colors duration-300">
            {/* Sidebar Navigation */}
            <Sidebar />

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col h-screen overflow-hidden">
                {/* Top Header (Mobile Toggle & Theme Switcher) */}
                <header className="h-20 flex items-center justify-end px-8 border-b border-border/40 bg-card/30 backdrop-blur-md">
                    <ThemeToggle />
                </header>

                {/* Dashboard Page Content */}
                <div className="flex-1 overflow-y-auto p-8">
                    <div className="max-w-7xl mx-auto">{children}</div>
                </div>
            </main>
        </div>
    );
}
