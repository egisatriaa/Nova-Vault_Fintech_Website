import { BalanceCard } from '@/components/nova/BalanceCard';
import { TransactionsPreview } from '@/components/nova/TransactionsPreview';
import { ExchangeMiniTable } from '@/components/nova/ExchangeMiniTable';
import { Wallet, TrendingUp } from 'lucide-react';

export default function DashboardOverviewPage() {
    return (
        <div className="space-y-8 animate-in fade-in zoom-in-95 duration-500">
            {/* Page Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-display font-bold text-foreground mb-1">
                        Dashboard
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Let's manage your finance wallet
                    </p>
                </div>

                {/* Desktop Header Stats */}
                <div className="hidden lg:flex items-center gap-8">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 flex items-center justify-center">
                            <Wallet className="w-5 h-5" />
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <p className="text-sm font-bold text-foreground">
                                    $989.80
                                </p>
                                <span className="text-[10px] font-bold text-green-500 bg-green-500/10 px-1.5 py-0.5 rounded-md">
                                    +12%
                                </span>
                            </div>
                            <p className="text-[11px] text-muted-foreground uppercase tracking-wider font-semibold">
                                Weekly totals
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-green-500/10 border border-green-500/20 text-green-500 flex items-center justify-center">
                            <TrendingUp className="w-5 h-5" />
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <p className="text-sm font-bold text-foreground">
                                    $4,245.29
                                </p>
                                <span className="text-[10px] font-bold text-destructive bg-destructive/10 px-1.5 py-0.5 rounded-md">
                                    -3%
                                </span>
                            </div>
                            <p className="text-[11px] text-muted-foreground uppercase tracking-wider font-semibold">
                                Monthly totals
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Grid Layout */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                {/* Left Column (Wider for Balance and Transactions) */}
                <div className="xl:col-span-2 space-y-6 flex flex-col">
                    {/* Top Balance & Actions area */}
                    <BalanceCard />

                    {/* Recent Transactions List */}
                    <div className="flex-1">
                        <TransactionsPreview />
                    </div>
                </div>

                {/* Right Column (Narrower for supplementary widgets) */}
                <div className="space-y-6 flex flex-col">
                    {/* Cards visual area (MVP addon) */}
                    <div className="bg-card/30 rounded-2xl p-6 border border-border/50 shadow-sm relative overflow-hidden group">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-base font-semibold text-foreground">
                                My Card
                            </h3>
                            <button className="text-muted-foreground hover:text-foreground w-8 h-8 rounded-full border border-border/50 bg-background/50 flex items-center justify-center transition-colors">
                                +
                            </button>
                        </div>

                        <div className="w-full aspect-[1.586] rounded-xl nova-gradient p-6 flex flex-col justify-between shadow-xl shadow-primary/20 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10" />

                            <div className="flex justify-between items-start relative z-10">
                                <span className="text-lg font-bold text-white tracking-widest font-display">
                                    Premium
                                </span>
                                <span className="text-sm font-mono text-white/80 tracking-widest">
                                    **** 1777
                                </span>
                            </div>

                            <div className="flex justify-between items-end relative z-10">
                                <span className="text-sm text-white/90 font-medium tracking-wide">
                                    Olga Bals
                                </span>
                                <span className="text-sm font-mono text-white/90">
                                    07/26
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Exchange Rates Mini widget */}
                    <div className="flex-1">
                        <ExchangeMiniTable />
                    </div>
                </div>
            </div>
        </div>
    );
}
