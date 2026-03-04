'use client';

import { BalanceCard } from '@/components/nova/BalanceCard';
import { BalanceChart } from '@/components/nova/BalanceChart';
import { MyCard } from '@/components/nova/MyCard';
import { MyPlan } from '@/components/nova/MyPlan';
import { QuickTransfer } from '@/components/nova/QuickTransfer';
import { ActionModals } from '@/components/nova/ActionModals';
import { TransactionsPreview } from '@/components/nova/TransactionsPreview';
import { ExchangeMiniTable } from '@/components/nova/ExchangeMiniTable';
import {
    Wallet,
    TrendingUp,
    TrendingDown,
    Download,
    Calendar,
    ChevronDown,
} from 'lucide-react';
import { useStore } from '@/lib/store';
import {
    StatCardSkeleton,
    ChartSkeleton,
    TransactionSkeleton,
    CardSkeleton,
    PlanSkeleton,
    QuickTransferSkeleton,
} from '@/components/nova/SkeletonComponents';

export default function DashboardOverviewPage() {
    const {
        user,
        transactions,
        isUserLoading,
        isWalletLoading,
        isTransactionsLoading,
    } = useStore();

    const formatIDR = (amount) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(amount || 0);
    };

    // Calculate basic stats from transactions
    const totalIncome =
        transactions
            ?.filter((t) => !t.isDebit)
            .reduce((sum, t) => sum + Number(t.amount), 0) || 0;

    const totalExpense =
        transactions
            ?.filter((t) => t.isDebit)
            .reduce((sum, t) => sum + Number(t.amount), 0) || 0;

    return (
        <div className="space-y-8 animate-in fade-in zoom-in-95 duration-500">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-display font-bold text-foreground mb-1 flex items-center gap-2">
                        Senang bertemu Anda kembali,{' '}
                        {user?.full_name?.split(' ')[0] || 'User'}!{' '}
                        <span className="text-2xl">👋</span>
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Berikut adalah ringkasan aktivitas Anda minggu ini!
                    </p>
                </div>

                <div className="flex items-center gap-3">

                    <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-border/50 bg-card/30 hover:bg-muted/50 transition-colors text-sm font-medium">
                        Ekspor
                        <Download className="w-4 h-4 text-muted-foreground" />
                    </button>
                </div>
            </div>

            {/* Main Grid Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column (Wider for Stats, Chart, Balance, and Transactions) */}
                <div className="lg:col-span-2 space-y-6 flex flex-col">
                    {/* Stats Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
                        {/* Income Stat */}
                        {isTransactionsLoading || isWalletLoading ? (
                            <StatCardSkeleton />
                        ) : (
                            <div className="bg-[#e3fee5] border-none rounded-2xl p-6 shadow-sm flex flex-col justify-center">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 rounded-xl bg-green-500/20 text-green-600 flex items-center justify-center">
                                        <TrendingUp className="w-5 h-5" />
                                    </div>
                                    <span className="text-sm font-semibold text-green-950/70">
                                        Pemasukan
                                    </span>
                                </div>
                                <div className="flex items-end justify-between">
                                    <span className="text-3xl font-display font-bold text-green-950">
                                        {formatIDR(totalIncome || 0)}
                                    </span>
                                    <span className="text-xs font-bold text-green-700 bg-green-500/20 rounded-md px-2 py-1 mb-1">
                                        +2.4%
                                    </span>
                                </div>
                            </div>
                        )}

                        {/* Outcome Stat */}
                        {isTransactionsLoading || isWalletLoading ? (
                            <StatCardSkeleton />
                        ) : (
                            <div className="bg-[#ffe2e3] border-none rounded-2xl p-6 shadow-sm flex flex-col justify-center">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 rounded-xl bg-red-500/20 text-red-600 flex items-center justify-center">
                                        <TrendingDown className="w-5 h-5" />
                                    </div>
                                    <span className="text-sm font-semibold text-red-950/70">
                                        Pengeluaran
                                    </span>
                                </div>
                                <div className="flex items-end justify-between">
                                    <span className="text-3xl font-display font-bold text-red-950">
                                        {formatIDR(totalExpense || 0)}
                                    </span>
                                    <span className="text-xs font-bold text-red-700 bg-red-500/20 rounded-md px-2 py-1 mb-1">
                                        -1.2%
                                    </span>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Balance Chart Area */}
                    {isTransactionsLoading ? (
                        <ChartSkeleton />
                    ) : (
                        <BalanceChart />
                    )}

                    <div className="hidden">
                        {/* Hiding old BalanceCard momentarily */}
                        <BalanceCard />
                    </div>

                    {/* Recent Transactions List */}
                    <div className="flex-1">
                        {isTransactionsLoading ? (
                            <TransactionSkeleton />
                        ) : (
                            <TransactionsPreview />
                        )}
                    </div>
                </div>

                {/* Right Column (Narrower for supplementary widgets) */}
                <div className="space-y-6 flex flex-col">
                    {/* My Cards Widget */}
                    {isWalletLoading || isUserLoading ? (
                        <CardSkeleton />
                    ) : (
                        <MyCard />
                    )}

                    {/* My Plan (Savings Goals) Widget */}
                    {isWalletLoading ? <PlanSkeleton /> : <MyPlan />}

                    {/* Quick Transfer Widget */}
                    {isTransactionsLoading ? (
                        <QuickTransferSkeleton />
                    ) : (
                        <QuickTransfer />
                    )}

                    {/* Exchange Rates Mini widget */}
                    <div className="flex-1">
                        <ExchangeMiniTable />
                    </div>
                </div>
            </div>

            {/* Global Modal Provider */}
            <ActionModals />
        </div>
    );
}
