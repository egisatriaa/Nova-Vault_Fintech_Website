'use client';

import { useState } from 'react';
import { useStore } from '@/lib/store';
import { ArrowDownLeft, ArrowUpRight, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function TransactionsPage() {
    const { transactions } = useStore();
    const [filter, setFilter] = useState('All'); // 'All', 'Top-up', 'Transfer'
    const [searchQuery, setSearchQuery] = useState('');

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

    // Filter logic
    const filteredTransactions = transactions.filter((tx) => {
        const matchesFilter =
            filter === 'All'
                ? true
                : filter === 'Top-up'
                  ? tx.type === 'Deposit'
                  : filter === 'Transfer'
                    ? tx.type === 'Transfer'
                    : true;

        const matchesSearch =
            tx.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            tx.type.toLowerCase().includes(searchQuery.toLowerCase());

        return matchesFilter && matchesSearch;
    });

    return (
        <div className="space-y-6 animate-in fade-in zoom-in-95 duration-500">
            {/* Page Header */}
            <div>
                <h1 className="text-3xl font-display font-bold text-foreground">
                    Transactions
                </h1>
                <p className="text-sm text-muted-foreground mt-1">
                    Your complete transaction history and financial activity.
                </p>
            </div>

            <div className="bg-card/50 backdrop-blur-md border border-border/50 rounded-2xl p-6 shadow-sm">
                {/* Filters and Search Bar */}
                <div className="flex flex-col sm:flex-row gap-4 justify-between items-center mb-6">
                    <div className="flex gap-2 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0">
                        {['All', 'Top-up', 'Transfer'].map((f) => (
                            <Button
                                key={f}
                                variant={filter === f ? 'default' : 'outline'}
                                onClick={() => setFilter(f)}
                                className={cn(
                                    'rounded-full h-9',
                                    filter === f
                                        ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                                        : 'bg-card/50 border-border/50',
                                )}
                            >
                                {f}
                            </Button>
                        ))}
                    </div>

                    <div className="relative w-full sm:w-64">
                        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            placeholder="Search names or types..."
                            className="pl-9 bg-card/50 border-border/50 rounded-full h-10 w-full"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>

                {/* Main Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-border/40 text-sm text-muted-foreground">
                                <th className="py-4 px-4 font-semibold w-1/3">
                                    Name
                                </th>
                                <th className="py-4 px-4 font-semibold">
                                    Amount
                                </th>
                                <th className="py-4 px-4 font-semibold hidden md:table-cell">
                                    Date
                                </th>
                                <th className="py-4 px-4 font-semibold hidden sm:table-cell">
                                    Type
                                </th>
                                <th className="py-4 px-4 font-semibold text-right">
                                    Status
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredTransactions.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan="5"
                                        className="text-center py-12 text-muted-foreground text-sm"
                                    >
                                        No transactions match your search
                                        criteria.
                                    </td>
                                </tr>
                            ) : (
                                filteredTransactions.map((tx) => (
                                    <tr
                                        key={tx.id}
                                        className="border-b border-border/20 last:border-0 hover:bg-muted/30 transition-colors"
                                    >
                                        <td className="py-4 px-4">
                                            <div className="flex items-center gap-3">
                                                <div
                                                    className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${tx.isDebit ? 'bg-[#fee2e2] dark:bg-[#361616] text-[#ef4444] dark:text-[#f87171]' : 'bg-green-500/10 text-green-500'}`}
                                                >
                                                    {tx.isDebit ? (
                                                        <ArrowUpRight className="w-5 h-5" />
                                                    ) : (
                                                        <ArrowDownLeft className="w-5 h-5" />
                                                    )}
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="text-sm font-semibold text-foreground truncate max-w-[120px] md:max-w-none">
                                                        {tx.name}
                                                    </span>
                                                    <span className="text-xs text-muted-foreground sm:hidden">
                                                        {tx.type} • {tx.date}
                                                    </span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-4 px-4">
                                            <span
                                                className={`text-sm font-bold ${tx.isDebit ? 'text-foreground' : 'text-green-500'}`}
                                            >
                                                {tx.isDebit ? '-' : '+'}$
                                                {tx.amount.toFixed(2)}
                                            </span>
                                        </td>
                                        <td className="py-4 px-4 hidden md:table-cell text-sm text-muted-foreground">
                                            {tx.date}
                                        </td>
                                        <td className="py-4 px-4 hidden sm:table-cell">
                                            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground py-1 px-2 bg-muted/50 rounded-md border border-border/40">
                                                {tx.type}
                                            </span>
                                        </td>
                                        <td className="py-4 px-4 text-right">
                                            <Badge
                                                variant={getStatusVariant(
                                                    tx.status,
                                                )}
                                                className="text-[10px] uppercase font-bold"
                                            >
                                                {tx.status}
                                            </Badge>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
