'use client';

import { useState } from 'react';
import { useStore } from '@/lib/store';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { Loader2, Plus } from 'lucide-react';

export function MyPlan() {
    const { topUpFund } = useStore();

    const [isOpen, setIsOpen] = useState(false);
    const [amount, setAmount] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const resetForms = () => {
        setAmount('');
        setError('');
        setIsLoading(false);
    };

    const handleTopUp = async (e) => {
        e.preventDefault();
        setError('');
        const value = parseFloat(amount);

        if (isNaN(value) || value < 10000) {
            const err = 'Minimum top-up adalah Rp 10.000';
            setError(err);
            toast.error(err);
            return;
        }

        setIsLoading(true);

        try {
            await topUpFund(value);
            setIsOpen(false);
            resetForms();
            toast.success(
                `Berhasil menambah saldo sebesar Rp ${new Intl.NumberFormat('id-ID').format(value)}`,
            );
        } catch (error) {
            const errorMessage =
                error?.data?.message || error?.message || 'Top-up gagal';
            setError(errorMessage);
            toast.error(`Top-up gagal: ${errorMessage}`);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-card/30 rounded-2xl p-6 border border-border/50 shadow-sm relative overflow-hidden group">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-base font-semibold text-foreground">
                    Rencana Saya
                </h3>
                <button className="text-muted-foreground hover:text-foreground transition-colors">
                    <Plus className="w-5 h-5" />
                </button>
            </div>

            <div className="flex items-center gap-4 justify-between">
                {/* Dummy wallet items based on PayFlex reference */}
                {[
                    {
                        name: 'Rumah',
                        color: 'bg-blue-500/10 text-blue-500',
                        icon: '🏠',
                    },
                    {
                        name: 'Liburan',
                        color: 'bg-green-500/10 text-green-500',
                        icon: '🌲',
                    },
                    {
                        name: 'Mobil',
                        color: 'bg-yellow-500/10 text-yellow-500',
                        icon: '🚕',
                    },
                ].map((item, idx) => (
                    <div
                        key={idx}
                        className="flex flex-col items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
                    >
                        <div
                            className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl ${item.color}`}
                        >
                            {item.icon}
                        </div>
                        <span className="text-xs font-semibold text-muted-foreground">
                            {item.name}
                        </span>
                    </div>
                ))}

                {/* The Add Plan Trigger matching the styling */}
                <Dialog
                    open={isOpen}
                    onOpenChange={(open) => {
                        setIsOpen(open);
                        if (!open) resetForms();
                    }}
                >
                    <DialogTrigger asChild>
                        <div className="flex flex-col items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
                            <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl bg-purple-500/10 text-purple-500 border border-purple-500/20 shadow-sm">
                                <Plus className="w-5 h-5" />
                            </div>
                            <span className="text-xs font-semibold text-muted-foreground">
                                Tambah Rencana
                            </span>
                        </div>
                    </DialogTrigger>
                    {/* The Modal Content */}
                    <DialogContent className="sm:max-w-md border-gray-200 bg-white text-black">
                        <DialogHeader>
                            <DialogTitle className="text-black">
                                Buat Rencana Baru
                            </DialogTitle>
                            <DialogDescription>
                                Tentukan target baru untuk tabungan Anda.
                            </DialogDescription>
                        </DialogHeader>
                        <form
                            onSubmit={(e) => e.preventDefault()}
                            className="space-y-4 pt-4"
                        >
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <Label
                                        htmlFor="plan-name"
                                        className="text-black/70"
                                    >
                                        Nama Rencana
                                    </Label>
                                    <Input
                                        id="plan-name"
                                        placeholder="cth: Macbook Baru"
                                        className="text-black"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label
                                        htmlFor="target-amount"
                                        className="text-black/70"
                                    >
                                        Target Saldo (IDR)
                                    </Label>
                                    <Input
                                        id="target-amount"
                                        placeholder="0"
                                        className="text-black"
                                    />
                                </div>
                            </div>
                            <Button
                                type="submit"
                                className="w-full nova-gradient shadow-md shadow-primary/20"
                                onClick={() => {
                                    toast.info(
                                        'Fitur pembuatan rencana akan segera hadir!',
                                    );
                                    setIsOpen(false);
                                }}
                            >
                                Buat Rencana
                            </Button>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>
        </div>
    );
}
