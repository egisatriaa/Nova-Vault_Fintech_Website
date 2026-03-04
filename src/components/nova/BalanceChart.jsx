'use client';

import * as React from 'react';
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { useTheme } from 'next-themes';
import { useStore } from '@/lib/store';

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    ChartContainer,
    ChartLegend,
    ChartLegendContent,
    ChartTooltip,
    ChartTooltipContent,
} from '@/components/ui/chart';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

const chartConfig = {
    income: {
        label: 'Pemasukan',
        color: '#22c55e', // text-green-500
    },
    outcome: {
        label: 'Pengeluaran',
        color: '#ef4444', // text-red-500
    },
};

export function BalanceChart() {
    const { theme } = useTheme();
    const [mounted, setMounted] = React.useState(false);
    const [timeRange, setTimeRange] = React.useState('90d');
    const { transactions } = useStore();

    React.useEffect(() => {
        setMounted(true);
    }, []);

    // Generate real chart data from transaction history
    const chartData = React.useMemo(() => {
        const data = [];
        const today = new Date();
        today.setHours(23, 59, 59, 999);

        // Group income and outcome by date
        const aggregatesByDate = {};
        if (transactions && transactions.length > 0) {
            transactions.forEach((tx) => {
                const parts = tx.date.split('/');
                if (parts.length === 3) {
                    const d = new Date(`${parts[2]}-${parts[1]}-${parts[0]}`);
                    const dateStr = d.toISOString().split('T')[0];

                    if (!aggregatesByDate[dateStr]) {
                        aggregatesByDate[dateStr] = { income: 0, outcome: 0 };
                    }

                    const amount = parseFloat(tx.amount) || 0;
                    if (tx.isDebit) {
                        aggregatesByDate[dateStr].outcome += amount;
                    } else {
                        aggregatesByDate[dateStr].income += amount;
                    }
                }
            });
        }

        // Walk backward for 90 days
        for (let i = 0; i <= 90; i++) {
            const d = new Date(today);
            d.setDate(d.getDate() - i);
            const dateStr = d.toISOString().split('T')[0];

            data.push({
                date: dateStr,
                income: aggregatesByDate[dateStr]?.income || 0,
                outcome: aggregatesByDate[dateStr]?.outcome || 0,
            });
        }

        return data.reverse();
    }, [transactions]);

    const filteredData = chartData.filter((item) => {
        const date = new Date(item.date);
        const referenceDate = new Date();
        let daysToSubtract = 90;
        if (timeRange === '30d') {
            daysToSubtract = 30;
        } else if (timeRange === '7d') {
            daysToSubtract = 7;
        }
        const startDate = new Date(referenceDate);
        startDate.setDate(startDate.getDate() - daysToSubtract);
        return date >= startDate;
    });

    return (
        <Card className="pt-0 border-border/50 shadow-sm col-span-2 bg-card/30 backdrop-blur-md dark:bg-white dark:text-black">
            <CardHeader className="flex flex-col items-center gap-2 space-y-0 border-b border-border/40 py-5 sm:flex-row">
                <div className="grid flex-1 gap-1">
                    <CardTitle className="text-xl dark:text-black">
                        Pemasukan vs Pengeluaran
                    </CardTitle>
                    <CardDescription className="dark:text-gray-500">
                        Membandingkan pergerakan dana harian Anda
                    </CardDescription>
                </div>
                <Select value={timeRange} onValueChange={setTimeRange}>
                    <SelectTrigger
                        className="w-[160px] rounded-lg sm:ml-auto dark:bg-white dark:text-black dark:border-gray-200 dark:hover:bg-gray-50"
                        aria-label="Pilih rentang waktu"
                    >
                        <SelectValue placeholder="3 Bulan Terakhir" />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl dark:bg-white dark:text-black dark:border-gray-200">
                        <SelectItem
                            value="90d"
                            className="rounded-lg dark:focus:bg-gray-100 dark:focus:text-black"
                        >
                            3 Bulan Terakhir
                        </SelectItem>
                        <SelectItem
                            value="30d"
                            className="rounded-lg dark:focus:bg-gray-100 dark:focus:text-black"
                        >
                            30 Hari Terakhir
                        </SelectItem>
                        <SelectItem
                            value="7d"
                            className="rounded-lg dark:focus:bg-gray-100 dark:focus:text-black"
                        >
                            7 Hari Terakhir
                        </SelectItem>
                    </SelectContent>
                </Select>
            </CardHeader>
            <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
                <ChartContainer
                    config={chartConfig}
                    className="aspect-auto h-[250px] w-full"
                >
                    <AreaChart data={filteredData}>
                        <defs>
                            <linearGradient
                                id="fillIncome"
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                            >
                                <stop
                                    offset="5%"
                                    stopColor="var(--color-income)"
                                    stopOpacity={0.8}
                                />
                                <stop
                                    offset="95%"
                                    stopColor="var(--color-income)"
                                    stopOpacity={0.1}
                                />
                            </linearGradient>
                            <linearGradient
                                id="fillOutcome"
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                            >
                                <stop
                                    offset="5%"
                                    stopColor="var(--color-outcome)"
                                    stopOpacity={0.8}
                                />
                                <stop
                                    offset="95%"
                                    stopColor="var(--color-outcome)"
                                    stopOpacity={0.1}
                                />
                            </linearGradient>
                        </defs>
                        <CartesianGrid
                            vertical={false}
                            stroke="var(--border)"
                            opacity={0.4}
                        />
                        <XAxis
                            dataKey="date"
                            tickLine={false}
                            axisLine={false}
                            tickMargin={8}
                            minTickGap={32}
                            tick={{
                                fill:
                                    mounted && theme === 'dark'
                                        ? 'rgba(0,0,0,0.7)'
                                        : 'rgba(0,0,0,0.7)',
                                fontSize: 12,
                            }}
                            tickFormatter={(value) => {
                                const date = new Date(value);
                                return date.toLocaleDateString('id-ID', {
                                    month: 'short',
                                    day: 'numeric',
                                });
                            }}
                        />
                        <YAxis hide />
                        <ChartTooltip
                            cursor={{
                                stroke: 'var(--primary)',
                                strokeWidth: 1,
                                strokeDasharray: '4 4',
                            }}
                            content={
                                <ChartTooltipContent
                                    labelFormatter={(value) => {
                                        return new Date(
                                            value,
                                        ).toLocaleDateString('id-ID', {
                                            month: 'short',
                                            day: 'numeric',
                                            year: 'numeric',
                                        });
                                    }}
                                    indicator="dot"
                                />
                            }
                        />
                        <ChartLegend content={<ChartLegendContent />} />
                        <Area
                            dataKey="income"
                            type="monotone"
                            fill="url(#fillIncome)"
                            stroke="var(--color-income)"
                            strokeWidth={3}
                            activeDot={{
                                r: 6,
                                fill: 'var(--color-income)',
                                stroke: 'var(--background)',
                                strokeWidth: 3,
                            }}
                        />
                        <Area
                            dataKey="outcome"
                            type="monotone"
                            fill="url(#fillOutcome)"
                            stroke="var(--color-outcome)"
                            strokeWidth={3}
                            activeDot={{
                                r: 6,
                                fill: 'var(--color-outcome)',
                                stroke: 'var(--background)',
                                strokeWidth: 3,
                            }}
                        />
                    </AreaChart>
                </ChartContainer>
            </CardContent>
        </Card>
    );
}
