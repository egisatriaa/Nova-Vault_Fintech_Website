'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from 'next-themes';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Toaster } from '@/components/ui/toaster';
import { Toaster as Sonner } from '@/components/ui/sonner';
import { useStore } from '@/lib/store';
import Preloader from '@/components/nova/Preloader';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';

const queryClient = new QueryClient();

export function Providers({ children }) {
    const {
        isInitialLoadComplete,
        setInitialLoadComplete,
        fetchUserAndWallet,
        user,
    } = useStore();

    // Start fetching data as soon as the app mounts (during preloader)
    useEffect(() => {
        if (!user) {
            fetchUserAndWallet().catch((err) => {
                // Ignore 401 errors (user not logged in is normal state)
                if (err.status !== 401) {
                    console.error('Initial load error:', err);
                }
            });
        }
    }, [fetchUserAndWallet, user]);

    return (
        <QueryClientProvider client={queryClient}>
            <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
                <TooltipProvider>
                    <AnimatePresence mode="wait">
                        {!isInitialLoadComplete && (
                            <motion.div
                                key="preloader"
                                className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-background"
                                exit={{ opacity: 0 }}
                                transition={{
                                    duration: 0.8,
                                    ease: 'easeInOut',
                                }}
                            >
                                <Preloader
                                    onComplete={() =>
                                        setInitialLoadComplete(true)
                                    }
                                />
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {isInitialLoadComplete && (
                        <motion.div
                            key="content"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.5 }}
                        >
                            {children}
                        </motion.div>
                    )}
                    <Toaster />
                    <Sonner />
                </TooltipProvider>
            </ThemeProvider>
        </QueryClientProvider>
    );
}
