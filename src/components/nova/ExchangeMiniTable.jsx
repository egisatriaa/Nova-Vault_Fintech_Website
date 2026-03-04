'use client';

import { useEffect, useState } from 'react';
import { useStore } from '@/lib/store';
import { RefreshCw, TrendingUp, TrendingDown } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export function ExchangeMiniTable() {
    const { exchangeRates, setExchangeRates, isRatesLoading, setRatesLoading } =
        useStore();
    const [lastUpdated, setLastUpdated] = useState(null);

    const fetchRates = async () => {
        setRatesLoading(true);
        try {
            // Fetching base USD rates to calculate against IDR/EUR/GBP
            const response = await fetch(
                'https://api.frankfurter.dev/v1/latest?base=USD&symbols=IDR,EUR,GBP,JPY,SGD',
            );
            const data = await response.json();

            // Format for display (Base: 1 USD)
            const rates = [
                {
                    currency: 'IDR',
                    rate: data.rates.IDR,
                    trend: 'up',
                    change: '+0.4%',
                },
                {
                    currency: 'EUR',
                    rate: data.rates.EUR,
                    trend: 'down',
                    change: '-0.1%',
                },
                {
                    currency: 'GBP',
                    rate: data.rates.GBP,
                    trend: 'up',
                    change: '+0.2%',
                },
                {
                    currency: 'SGD',
                    rate: data.rates.SGD,
                    trend: 'up',
                    change: '+0.05%',
                },
            ];

            setExchangeRates(rates);
            setLastUpdated(
                new Date().toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                }),
            );
        } catch (error) {
            console.error('Failed to fetch rates:', error);
        } finally {
            setRatesLoading(false);
        }
    };

    useEffect(() => {
        if (!exchangeRates || Object.keys(exchangeRates).length === 0) {
            fetchRates();
        }
    }, []);

    return (
        <div className="bg-card/50 backdrop-blur-md border border-border/50 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="text-lg font-display font-semibold text-foreground">
                        Kurs Mata Uang
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1">
                        Basis: 1 USD •{' '}
                        {lastUpdated
                            ? `Diperbarui pukul ${lastUpdated}`
                            : 'Mengambil data...'}
                    </p>
                </div>
                <button
                    onClick={fetchRates}
                    disabled={isRatesLoading}
                    className="p-2 bg-background/50 hover:bg-muted text-muted-foreground hover:text-foreground rounded-full transition-colors disabled:opacity-50"
                >
                    <RefreshCw
                        className={`w-4 h-4 ${isRatesLoading ? 'animate-spin' : ''}`}
                    />
                </button>
            </div>

            <div className="space-y-4">
                {isRatesLoading &&
                (!exchangeRates || exchangeRates.length === 0)
                    ? Array(4)
                          .fill(0)
                          .map((_, i) => (
                              <div
                                  key={i}
                                  className="flex justify-between items-center py-2"
                              >
                                  <Skeleton className="h-4 w-12" />
                                  <Skeleton className="h-4 w-20" />
                                  <Skeleton className="h-4 w-10" />
                              </div>
                          ))
                    : Array.isArray(exchangeRates) &&
                      exchangeRates.map((item) => (
                          <div
                              key={item.currency}
                              className="flex items-center justify-between py-2 border-b border-border/30 last:border-0"
                          >
                              <span className="text-sm font-semibold text-foreground items-center gap-2 flex">
                                  <img
                                      src={`https://flagcdn.com/w20/${item.currency.slice(0, 2).toLowerCase()}.png`}
                                      alt={item.currency}
                                      className="w-5 h-auto rounded-sm"
                                      onError={(e) =>
                                          (e.target.style.display = 'none')
                                      }
                                  />
                                  {item.currency}
                              </span>
                              <span className="text-sm text-muted-foreground text-right flex-1">
                                  {new Intl.NumberFormat('en-US', {
                                      style: 'decimal',
                                      minimumFractionDigits: 2,
                                      maximumFractionDigits: 2,
                                  }).format(item.rate)}
                              </span>
                              <span
                                  className={`text-xs font-semibold w-16 text-right flex items-center justify-end gap-1 ${item.trend === 'up' ? 'text-green-500' : 'text-destructive'}`}
                              >
                                  {item.trend === 'up' ? (
                                      <TrendingUp className="w-3 h-3" />
                                  ) : (
                                      <TrendingDown className="w-3 h-3" />
                                  )}
                                  {item.change}
                              </span>
                          </div>
                      ))}
            </div>
        </div>
    );
}
