'use client';

import { useState } from 'react';
import { useStore } from '@/lib/store';
import {
    Eye,
    EyeOff,
    Snowflake,
    Settings,
    ChevronLeft,
    ChevronRight,
    Plus,
    Send,
} from 'lucide-react';

export function MyCard() {
    const { user, wallet, setTopUpModalOpen, setTransferModalOpen } =
        useStore();
    const [showBalance, setShowBalance] = useState(true);

    // Format currency to IDR for the card balance
    const formatIDR = (amount) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(amount || 0);
    };

    return (
        <div className="bg-card/30 rounded-2xl p-6 border border-border/50 shadow-sm relative overflow-hidden group">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-base font-semibold text-foreground">
                    Kartu Saya
                </h3>
                <div className="flex items-center gap-2 text-muted-foreground">
                    <button className="hover:text-foreground transition-colors p-1">
                        <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button className="hover:text-foreground transition-colors p-1">
                        <ChevronRight className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* The Visa Card - PayFlex Style */}
            <div className="max-w-[360px] mx-auto w-full aspect-[1.586] rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 p-6 flex flex-col justify-between shadow-xl shadow-blue-500/20 relative overflow-hidden mb-6 transition-all duration-300">
                {/* Decorative background shapes */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
                <div className="absolute bottom-[-10%] right-[-10%] w-full h-full bg-gradient-to-tl from-white/10 to-transparent skew-x-12 pointer-events-none" />

                <div className="flex justify-between items-start relative z-10">
                    <span className="text-xl font-bold text-white tracking-widest font-display italic">
                        VISA
                    </span>
                    <span className="text-sm font-medium text-white/90 tracking-widest">
                        {user?.account_number || '••••••••'}
                    </span>
                </div>

                <div className="relative z-10 mt-auto mb-4 flex items-end justify-between">
                    <div>
                        <span className="text-xs text-white/70 block mb-1">
                            Saldo
                        </span>
                        <span className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                            {showBalance
                                ? formatIDR(wallet?.balance || 0)
                                : '••••••••'}
                        </span>
                    </div>
                    <button
                        onClick={() => setShowBalance(!showBalance)}
                        className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
                        title={
                            showBalance
                                ? 'Sembunyikan Saldo'
                                : 'Tampilkan Saldo'
                        }
                    >
                        {showBalance ? (
                            <EyeOff className="w-4 h-4" />
                        ) : (
                            <Eye className="w-4 h-4" />
                        )}
                    </button>
                </div>

                <div className="flex justify-between items-end relative z-10">
                    <span className="text-xs text-white/90 font-medium tracking-wide">
                        {user?.full_name || 'Memuat...'}
                    </span>
                    <span className="text-xs font-mono text-white/90">
                        ••/••
                    </span>
                </div>
            </div>

            {/* Card Actions */}
            <div className="flex items-center gap-3 max-w-[360px] mx-auto">
                <button
                    onClick={() => setTopUpModalOpen(true)}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-green-500 hover:bg-green-600 transition-all text-sm font-semibold text-white shadow-lg shadow-green-500/20"
                >
                    <Plus className="w-4 h-4" />
                    Isi Saldo
                </button>
                <button
                    onClick={() => setTransferModalOpen(true)}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-blue-500 hover:bg-blue-600 transition-all text-sm font-semibold text-white shadow-lg shadow-blue-500/20"
                >
                    <Send className="w-4 h-4" />
                    Transfer
                </button>
            </div>
        </div>
    );
}
