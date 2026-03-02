'use client';

import { useStore } from '@/lib/store';
import { Badge } from '@/components/ui/badge';
import { ArrowDownLeft, ArrowUpRight, Copy } from 'lucide-react';
import Link from 'next/link';

export function TransactionsPreview() {
    const { transactions } = useStore();

    // Get only the 5 most recent transactions
    const recentTransactions = transactions.slice(0, 5);

    const getStatusVariant = (status) => {
        switch (status) {
            case 'Paid':
                return 'default';
            case 'Pending':
                return 'secondary';
            case 'Canceled':
                return 'destructive';
            default:
                return 'outline';
        }
    };

    return (
        <div className="bg-card/50 backdrop-blur-md border border-border/50 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-display font-semibold text-foreground">
                    Recent Transactions
                </h3>
                <Link
                    href="/transactions"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1"
                >
                    View All
                </Link>
            </div>

            <div className="space-y-4">
                {recentTransactions.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground text-sm">
                        No recent transactions found.
                    </div>
                ) : (
                    recentTransactions.map((tx) => (
                        <div
                            key={tx.id}
                            className="flex items-center justify-between py-2 border-b border-border/30 last:border-0"
                        >
                            <div className="flex items-center gap-4">
                                <div
                                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${tx.isDebit ? 'bg-destructive/10 text-destructive' : 'bg-green-500/10 text-green-500'}`}
                                >
                                    {tx.isDebit ? (
                                        <ArrowUpRight className="w-5 h-5" />
                                    ) : (
                                        <ArrowDownLeft className="w-5 h-5" />
                                    )}
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-foreground">
                                        {tx.name}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        {tx.date} • {tx.type}
                                    </p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p
                                    className={`text-sm font-semibold ${tx.isDebit ? 'text-foreground' : 'text-green-500'}`}
                                >
                                    {tx.isDebit ? '-' : '+'}$
                                    {tx.amount.toFixed(2)}
                                </p>
                                <Badge
                                    variant={getStatusVariant(tx.status)}
                                    className="mt-1 text-[10px] uppercase font-bold px-2 py-0"
                                >
                                    {tx.status}
                                </Badge>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
