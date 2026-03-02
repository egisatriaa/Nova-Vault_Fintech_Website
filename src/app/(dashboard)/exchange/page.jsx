'use client';

import { useEffect, useState } from 'react';
import { useStore } from '@/lib/store';
import { RefreshCw, TrendingUp, TrendingDown, Info } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';

export default function ExchangeRatesPage() {
    const { exchangeRates, setExchangeRates, isRatesLoading, setRatesLoading } =
        useStore();
    const [lastUpdated, setLastUpdated] = useState(null);
    const [baseCurrency, setBaseCurrency] = useState('USD');

    const CURRENCIES = [
        'IDR',
        'EUR',
        'GBP',
        'JPY',
        'SGD',
        'AUD',
        'CAD',
        'CHF',
        'CNY',
        'HKD',
    ];

    const fetchRates = async () => {
        setRatesLoading(true);
        try {
            const symbols = CURRENCIES.filter((c) => c !== baseCurrency).join(
                ',',
            );
            const response = await fetch(
                `https://api.frankfurter.dev/v1/latest?base=${baseCurrency}&symbols=${symbols}`,
            );
            const data = await response.json();

            // Format for display
            const rates = Object.entries(data.rates).map(
                ([currency, rate]) => ({
                    currency,
                    rate,
                    // Simulate trend logic for MVP visual flair
                    trend: Math.random() > 0.4 ? 'up' : 'down',
                    change: `${Math.random() > 0.4 ? '+' : '-'}${(Math.random() * 0.8).toFixed(2)}%`,
                }),
            );

            // If we're on USD base, we update the global store too
            if (baseCurrency === 'USD') {
                const miniTableRates = rates.filter((r) =>
                    ['IDR', 'EUR', 'GBP', 'SGD'].includes(r.currency),
                );
                setExchangeRates(miniTableRates);
            }

            setLastUpdated(
                new Date().toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                }),
            );
            return rates;
        } catch (error) {
            console.error('Failed to fetch full rates:', error);
            return [];
        } finally {
            setRatesLoading(false);
        }
    };

    const [displayRates, setDisplayRates] = useState([]);

    useEffect(() => {
        fetchRates().then((rates) => {
            if (rates.length > 0) setDisplayRates(rates);
        });

        // Optional: Auto refresh every 60s
        const interval = setInterval(() => {
            fetchRates().then((rates) => {
                if (rates.length > 0) setDisplayRates(rates);
            });
        }, 60000);

        return () => clearInterval(interval);
    }, [baseCurrency]);

    return (
        <div className="space-y-6 animate-in fade-in zoom-in-95 duration-500">
            {/* Page Header */}
            <div>
                <h1 className="text-3xl font-display font-bold text-foreground">
                    Exchange Rates
                </h1>
                <p className="text-sm text-muted-foreground mt-1">
                    Live reference exchange rates powered by Frankfurter API.
                </p>
            </div>

            <div className="bg-card/50 backdrop-blur-md border border-border/50 rounded-2xl p-6 shadow-sm">
                {/* Top Controls */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 bg-background/50 border border-border/50 rounded-lg p-1">
                            {['USD', 'EUR', 'IDR'].map((base) => (
                                <button
                                    key={base}
                                    onClick={() => setBaseCurrency(base)}
                                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                                        baseCurrency === base
                                            ? 'bg-primary text-primary-foreground shadow-sm'
                                            : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
                                    }`}
                                >
                                    {base}
                                </button>
                            ))}
                        </div>
                        <span className="text-xs text-muted-foreground flex items-center gap-1 hidden sm:flex">
                            <Info className="w-3 h-3" />
                            Select Base Currency
                        </span>
                    </div>

                    <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                        <p className="text-xs text-muted-foreground">
                            {lastUpdated
                                ? `Last refreshed: ${lastUpdated}`
                                : 'Loading...'}
                        </p>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() =>
                                fetchRates().then((rates) => {
                                    if (rates.length > 0)
                                        setDisplayRates(rates);
                                })
                            }
                            disabled={isRatesLoading}
                            className="bg-background/50 border-border/50 h-8"
                        >
                            <RefreshCw
                                className={`w-3.5 h-3.5 mr-2 ${isRatesLoading ? 'animate-spin' : ''}`}
                            />
                            Refresh
                        </Button>
                    </div>
                </div>

                {/* Rates Full Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {isRatesLoading && displayRates.length === 0
                        ? Array(9)
                              .fill(0)
                              .map((_, i) => (
                                  <div
                                      key={i}
                                      className="p-4 rounded-xl border border-border/30 bg-card/20 flex justify-between items-center"
                                  >
                                      <div className="flex items-center gap-3">
                                          <Skeleton className="w-8 h-6 rounded-sm" />
                                          <Skeleton className="w-12 h-5" />
                                      </div>
                                      <div className="space-y-2">
                                          <Skeleton className="w-20 h-5" />
                                          <Skeleton className="w-12 h-3 ml-auto" />
                                      </div>
                                  </div>
                              ))
                        : displayRates.map((item) => (
                              <div
                                  key={item.currency}
                                  className="p-4 rounded-xl border border-border/40 hover:border-primary/40 bg-card/30 hover:bg-card/60 transition-all flex justify-between items-center group cursor-default"
                              >
                                  <div className="flex items-center gap-3">
                                      <img
                                          src={`https://flagcdn.com/w40/${item.currency.slice(0, 2).toLowerCase()}.png`}
                                          alt={item.currency}
                                          className="w-8 object-cover rounded-sm shadow-sm opacity-80 group-hover:opacity-100 transition-opacity"
                                          onError={(e) =>
                                              (e.target.style.display = 'none')
                                          }
                                      />
                                      <span className="text-base font-bold text-foreground">
                                          {item.currency}
                                      </span>
                                  </div>

                                  <div className="text-right">
                                      <p className="text-lg font-mono text-muted-foreground group-hover:text-foreground transition-colors">
                                          {new Intl.NumberFormat('en-US', {
                                              style: 'decimal',
                                              minimumFractionDigits: 2,
                                              maximumFractionDigits: 4,
                                          }).format(item.rate)}
                                      </p>
                                      <span
                                          className={`text-xs font-semibold flex items-center justify-end gap-1 mt-0.5 ${item.trend === 'up' ? 'text-green-500' : 'text-destructive'}`}
                                      >
                                          {item.trend === 'up' ? (
                                              <TrendingUp className="w-3 h-3" />
                                          ) : (
                                              <TrendingDown className="w-3 h-3" />
                                          )}
                                          {item.change}
                                      </span>
                                  </div>
                              </div>
                          ))}
                </div>
            </div>
        </div>
    );
}
