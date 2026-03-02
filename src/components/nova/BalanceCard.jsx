'use client';

import { useStore } from '@/lib/store';
import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { ActionModals } from '@/components/nova/ActionModals';

export function BalanceCard() {
    const { wallet } = useStore();
    const [showBalance, setShowBalance] = useState(true);

    // Format currency to IDR
    const formatIDR = (amount) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(amount);
    };

    return (
        <div className="bg-card/50 backdrop-blur-md border border-border/50 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h3 className="text-sm font-medium text-muted-foreground mb-1">
                        Total Balance
                    </h3>
                    <div className="flex items-center gap-3">
                        <span className="text-3xl font-display font-bold text-foreground">
                            {showBalance
                                ? formatIDR(wallet.idrBalance || 576400000)
                                : 'Rp. ••••••••'}
                        </span>
                        <button
                            onClick={() => setShowBalance(!showBalance)}
                            className="text-muted-foreground hover:text-foreground transition-colors p-1"
                        >
                            {showBalance ? (
                                <EyeOff className="w-5 h-5" />
                            ) : (
                                <Eye className="w-5 h-5" />
                            )}
                        </button>
                    </div>
                </div>
                <div className="text-right">
                    <span className="inline-flex items-center justify-center bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-semibold">
                        +12.5% This Month
                    </span>
                    <p className="text-xs text-muted-foreground mt-2">
                        Last updated 2 mins ago
                    </p>
                </div>
            </div>

            <ActionModals />
        </div>
    );
}
