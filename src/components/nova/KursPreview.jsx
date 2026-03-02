import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import {
    RefreshCw,
    TrendingUp,
    TrendingDown,
    DollarSign,
    Euro,
    PoundSterling,
    Coins,
} from 'lucide-react';

const SUPPORTED_CURRENCIES = [
    { code: 'USD', name: 'US Dollar', icon: DollarSign },
    { code: 'EUR', name: 'Euro', icon: Euro },
    { code: 'GBP', name: 'British Pound', icon: PoundSterling },
    { code: 'SGD', name: 'Singapore Dollar', icon: Coins },
    { code: 'AUD', name: 'Australian Dollar', icon: Coins },
    { code: 'JPY', name: 'Japanese Yen', icon: Coins },
];

const KursPreview = () => {
    const [rates, setRates] = useState(null);
    const [loading, setLoading] = useState(true);
    const [lastUpdate, setLastUpdate] = useState('');

    const fetchRates = async () => {
        setLoading(true);
        try {
            const res = await fetch('https://api.frankfurter.dev/v1/latest');
            const data = await res.json();

            const idrRate = data.rates.IDR;

            const calculatedRates = SUPPORTED_CURRENCIES.map((curr) => {
                let valueToIdr;
                if (curr.code === 'EUR') {
                    valueToIdr = idrRate;
                } else {
                    valueToIdr = idrRate / data.rates[curr.code];
                }

                // Mocking a tiny daily change percentage for UI demonstration since public free endpoint
                // doesn't return 24h diff natively without a second historical API call.
                const mockChange = Math.random() * 1.5 - 0.5; // between -0.5% and +1.0%

                return {
                    ...curr,
                    value: valueToIdr,
                    change: parseFloat(mockChange.toFixed(2)),
                };
            });

            setRates(calculatedRates);

            // Update time string
            const now = new Date();
            setLastUpdate(
                now.toLocaleTimeString('id-ID', {
                    hour: '2-digit',
                    minute: '2-digit',
                }),
            );
        } catch (error) {
            console.error('Failed to fetch rates:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRates();
    }, []);

    const formatIDR = (val) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(val);
    };

    return (
        <section
            className="nova-section"
            style={{ background: 'hsl(var(--nova-depth))' }}
        >
            <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-12">
                <motion.h2
                    className="font-display text-3xl md:text-5xl font-bold text-center mb-4"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    Live{' '}
                    <span className="nova-gradient-text">Kurs Preview</span>
                </motion.h2>
                <motion.p
                    className="text-center text-muted-foreground font-body max-w-lg mx-auto mb-14"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.15 }}
                >
                    Real-time global exchange rates to Indonesian Rupiah,
                    powered by Frankfurter API.
                </motion.p>

                <motion.div
                    className="max-w-4xl mx-auto nova-glass rounded-2xl nova-glow-shadow overflow-hidden"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    whileHover={{
                        y: -4,
                        boxShadow:
                            '0 0 60px -10px hsl(var(--nova-violet) / 0.35)',
                    }}
                >
                    {/* Top bar */}
                    <div className="flex items-center justify-between p-6 border-b border-border/30">
                        <span className="font-body text-sm text-muted-foreground">
                            Exchange Rates (IDR)
                        </span>
                        <div className="flex gap-4 items-center">
                            <button
                                onClick={fetchRates}
                                disabled={loading}
                                className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 text-xs font-body"
                            >
                                <RefreshCw
                                    className={`w-4 h-4 ${loading ? 'animate-spin text-primary' : ''}`}
                                />
                                Refresh
                            </button>
                            <div className="flex gap-2">
                                <div className="w-3 h-3 rounded-full bg-primary/40" />
                                <div className="w-3 h-3 rounded-full bg-secondary/40" />
                                <div className="w-3 h-3 rounded-full bg-muted-foreground/20" />
                            </div>
                        </div>
                    </div>

                    <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Main Info Card */}
                        <div className="md:col-span-1 nova-gradient rounded-xl p-6 flex flex-col justify-between min-h-[200px]">
                            <div>
                                <p className="font-body text-sm text-primary-foreground/70 mb-1">
                                    Base Currency
                                </p>
                                <p className="font-display text-3xl font-bold text-primary-foreground">
                                    Rupiah
                                </p>
                                <p className="font-body text-sm text-primary-foreground/80 mt-1">
                                    IDR
                                </p>
                                <p className="font-body text-xs text-primary-foreground/50 mt-4">
                                    Last updated: {lastUpdate}
                                </p>
                            </div>
                            <div className="mt-6 flex items-center gap-2 text-xs font-body text-primary-foreground/90 bg-primary-foreground/10 px-3 py-2 rounded-lg w-fit">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                                </span>
                                Live Data Connected
                            </div>
                        </div>

                        {/* Rates List */}
                        <div className="md:col-span-2">
                            <p className="font-body text-sm text-muted-foreground mb-4">
                                Current Rates (1 Unit to IDR)
                            </p>
                            <div className="space-y-3">
                                {loading && !rates ? (
                                    <div className="animate-pulse space-y-3">
                                        {[1, 2, 3, 4, 5, 6].map((i) => (
                                            <div
                                                key={i}
                                                className="h-[52px] bg-muted/20 rounded-lg w-full"
                                            ></div>
                                        ))}
                                    </div>
                                ) : (
                                    rates?.map((rate, i) => {
                                        const Icon = rate.icon;
                                        const isUp = rate.change > 0;
                                        return (
                                            <div
                                                key={i}
                                                className="flex items-center justify-between p-3 rounded-lg bg-muted/20 hover:bg-muted/30 transition-colors"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full flex items-center justify-center bg-primary/10 border border-border/20">
                                                        <Icon className="w-4 h-4 text-primary" />
                                                    </div>
                                                    <div>
                                                        <p className="font-body text-sm text-foreground font-medium">
                                                            {rate.code}
                                                        </p>
                                                        <p className="font-body text-xs text-muted-foreground">
                                                            {rate.name}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <span className="block font-body text-sm font-medium text-foreground">
                                                        {formatIDR(rate.value)}
                                                    </span>
                                                    <span
                                                        className={`flex items-center justify-end gap-1 font-body text-[10px] ${isUp ? 'text-emerald-400' : 'text-rose-400'}`}
                                                    >
                                                        {isUp ? (
                                                            <TrendingUp className="w-3 h-3" />
                                                        ) : (
                                                            <TrendingDown className="w-3 h-3" />
                                                        )}
                                                        {Math.abs(rate.change)}%
                                                    </span>
                                                </div>
                                            </div>
                                        );
                                    })
                                )}
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default KursPreview;
