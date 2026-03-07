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
import { PlusCircle, ArrowUpRight, Loader2 } from 'lucide-react';
import { ErrorModal } from './ErrorModal';
import { SuccessModal } from './SuccessModal';

export function ActionModals() {
    const {
        topUpFund,
        transferFund,
        verifyPin,
        isTopUpModalOpen: isTopUpOpen,
        isTransferModalOpen: isTransferOpen,
        setTopUpModalOpen: setIsTopUpOpen,
        setTransferModalOpen: setIsTransferOpen,
        showError,
        showSuccess,
    } = useStore();

    // Form States
    const [amount, setAmount] = useState('');
    const [topUpError, setTopUpError] = useState('');
    const [transferError, setTransferError] = useState('');
    const [recipient, setRecipient] = useState('');
    const [description, setDescription] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    // Transfer PIN States
    const [transferStep, setTransferStep] = useState('form'); // 'form' | 'pin'
    const [pin, setPin] = useState('');

    // Reset handlers
    const resetForms = () => {
        setAmount('');
        setTopUpError('');
        setTransferError('');
        setRecipient('');
        setDescription('');
        setPin('');
        setTransferStep('form');
        setIsLoading(false);
    };

    const handleTopUp = async (e) => {
        e.preventDefault();
        setTopUpError('');
        const value = parseFloat(amount);

        if (isNaN(value) || value < 10000) {
            const err = 'Minimum top-up adalah Rp 10.000';
            setTopUpError(err);
            toast.error(err);
            return;
        }

        setIsLoading(true);

        try {
            const response = await topUpFund(value);
            const snapToken = response.data?.snap_token;

            if (snapToken) {
                // Close modal before opening Snap to prevent backdrop blocking interaction
                setIsTopUpOpen(false);
                resetForms();

                window.snap.pay(snapToken, {
                    onSuccess: function (result) {
                        toast.success('Pembayaran berhasil dikonfirmasi!');
                        // Refetch wallet and transactions
                        useStore.getState().fetchUserAndWallet();
                    },
                    onPending: function (result) {
                        toast.info('Menunggu pembayaran Anda...');
                        setIsTopUpOpen(false);
                        resetForms();
                        useStore.getState().fetchTransactions();
                    },
                    onError: function (result) {
                        toast.error('Pembayaran gagal, silakan coba lagi.');
                    },
                    onClose: function () {
                        toast.warning('Anda belum menyelesaikan pembayaran.');
                    },
                });
            } else {
                throw new Error('Gagal mendapatkan token pembayaran');
            }
        } catch (error) {
            const errorMessage =
                error?.data?.message || error?.message || 'Top-up gagal';
            setTopUpError(errorMessage);
            showError(errorMessage, 'Top Up Gagal');
        } finally {
            setIsLoading(false);
        }
    };

    const handleTransfer = async (e) => {
        e.preventDefault();
        setTransferError('');
        const value = parseFloat(amount);

        if (!recipient.trim()) {
            toast.error('Harap masukkan nomor rekening tujuan');
            return;
        }

        if (isNaN(value) || value < 10000) {
            const err = 'Minimum transfer adalah Rp 10.000';
            setTransferError(err);
            toast.error(err);
            return;
        }

        setTransferStep('pin');
    };

    const handlePinSubmit = async (e) => {
        e.preventDefault();
        setTransferError('');

        if (pin.length !== 6) {
            setTransferError('PIN harus 6 digit');
            return;
        }

        setIsLoading(true);

        try {
            await verifyPin(pin);
            const value = parseFloat(amount);
            await transferFund(value, recipient, description);
            setIsTransferOpen(false);
            resetForms();
            showSuccess(
                `Transaksi berhasil! Dana telah dikirim.`,
                value,
                recipient,
            );
        } catch (error) {
            let errorMessage =
                error?.data?.message || error?.message || 'Transfer gagal';
            if (error?.status === 422 && error?.data?.errors) {
                const firstErrorKey = Object.keys(error.data.errors)[0];
                errorMessage = error.data.errors[firstErrorKey][0];
            }
            setTransferError(errorMessage);
            if (errorMessage !== 'PIN salah') {
                showError(errorMessage, 'Transfer Gagal');
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            {/* Top Up Modal */}
            <Dialog
                open={isTopUpOpen}
                onOpenChange={(open) => {
                    setIsTopUpOpen(open);
                    if (!open) resetForms();
                }}
            >
                <DialogContent className="sm:max-w-md border-gray-200 bg-white text-black">
                    <DialogHeader>
                        <DialogTitle className="text-black">
                            Top Up Saldo
                        </DialogTitle>
                        <DialogDescription>
                            Tambah saldo ke akun Nova Vault Anda.
                        </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleTopUp} className="space-y-4 pt-4">
                        <div className="space-y-4">
                            <Label
                                htmlFor="topup-amount"
                                className="text-black/70"
                            >
                                Nominal (IDR)
                            </Label>

                            <div className="grid grid-cols-3 gap-2 mb-4">
                                {[10000, 50000, 100000].map((preset) => (
                                    <Button
                                        key={preset}
                                        type="button"
                                        variant="outline"
                                        onClick={() => {
                                            setAmount(preset.toString());
                                            setTopUpError('');
                                        }}
                                        className={`h-10 text-xs font-semibold ${
                                            parseFloat(amount) === preset
                                                ? 'bg-primary text-primary-foreground border-primary shadow-sm shadow-primary/30'
                                                : 'text-black hover:border-primary/50'
                                        }`}
                                    >
                                        Rp {preset / 1000}k
                                    </Button>
                                ))}
                            </div>

                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">
                                    Rp
                                </span>
                                <Input
                                    id="topup-amount"
                                    type="text"
                                    inputMode="numeric"
                                    className={`pl-9 font-mono text-sm text-black ${topUpError ? 'border-destructive focus-visible:ring-destructive/50' : ''}`}
                                    placeholder="0"
                                    value={amount}
                                    onChange={(e) => {
                                        const val = e.target.value.replace(
                                            /[^0-9]/g,
                                            '',
                                        );
                                        setAmount(val);
                                        setTopUpError('');
                                    }}
                                    required
                                />
                            </div>

                            {topUpError && (
                                <p className="text-xs text-red-500 font-bold flex items-center animate-in fade-in slide-in-from-top-1">
                                    <span className="bg-red-50 text-red-500 p-0.5 rounded-full mr-2">
                                        !
                                    </span>
                                    {topUpError}
                                </p>
                            )}
                        </div>
                        <Button
                            type="submit"
                            className="w-full nova-gradient shadow-md shadow-primary/20"
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            ) : null}
                            {isLoading ? 'Memproses...' : 'Konfirmasi Top Up'}
                        </Button>
                    </form>
                </DialogContent>
            </Dialog>

            {/* Transfer Modal */}
            <Dialog
                open={isTransferOpen}
                onOpenChange={(open) => {
                    setIsTransferOpen(open);
                    if (!open) resetForms();
                }}
            >
                <DialogContent className="sm:max-w-md border-gray-200 bg-white text-black">
                    <DialogHeader>
                        <DialogTitle className="text-black">
                            {transferStep === 'form'
                                ? 'Kirim Uang'
                                : 'Verifikasi PIN'}
                        </DialogTitle>
                        <DialogDescription>
                            {transferStep === 'form'
                                ? 'Kirim saldo ke pengguna lain dengan aman.'
                                : 'Masukkan 6 digit PIN transaksi Anda.'}
                        </DialogDescription>
                    </DialogHeader>
                    {transferStep === 'form' ? (
                        <form
                            onSubmit={handleTransfer}
                            className="space-y-4 pt-4"
                        >
                            <div className="space-y-2">
                                <Label
                                    htmlFor="recipient"
                                    className="text-black/70"
                                >
                                    Nomor Rekening Tujuan
                                </Label>
                                <Input
                                    id="recipient"
                                    placeholder="e.g. 7880635037"
                                    value={recipient}
                                    onChange={(e) =>
                                        setRecipient(e.target.value)
                                    }
                                    className="text-black"
                                    required
                                />
                            </div>
                            <div className="space-y-4">
                                <Label
                                    htmlFor="transfer-amount"
                                    className="text-black/70"
                                >
                                    Nominal (IDR)
                                </Label>

                                <div className="grid grid-cols-3 gap-2 mb-4">
                                    {[10000, 50000, 100000].map((preset) => (
                                        <Button
                                            key={preset}
                                            type="button"
                                            variant="outline"
                                            onClick={() => {
                                                setAmount(preset.toString());
                                                setTransferError('');
                                            }}
                                            className={`h-10 text-xs font-semibold ${
                                                parseFloat(amount) === preset
                                                    ? 'bg-primary text-primary-foreground border-primary shadow-sm shadow-primary/30'
                                                    : 'text-black hover:border-primary/50'
                                            }`}
                                        >
                                            Rp {preset / 1000}k
                                        </Button>
                                    ))}
                                </div>

                                <div className="relative">
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">
                                        Rp
                                    </span>
                                    <Input
                                        id="transfer-amount"
                                        type="text"
                                        inputMode="numeric"
                                        className={`pl-9 font-mono text-sm text-black ${transferError ? 'border-destructive focus-visible:ring-destructive/50' : ''}`}
                                        placeholder="0"
                                        value={amount}
                                        onChange={(e) => {
                                            const val = e.target.value.replace(
                                                /[^0-9]/g,
                                                '',
                                            );
                                            setAmount(val);
                                            setTransferError('');
                                        }}
                                        required
                                    />
                                </div>

                                {transferError && (
                                    <p className="text-xs text-red-500 font-bold flex items-center animate-in fade-in slide-in-from-top-1">
                                        <span className="bg-red-50 text-red-500 p-0.5 rounded-full mr-2">
                                            !
                                        </span>
                                        {transferError}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label
                                    htmlFor="transfer-description"
                                    className="text-black/70"
                                >
                                    Deskripsi{' '}
                                    <span className="text-muted-foreground font-normal">
                                        (Opsional)
                                    </span>
                                </Label>
                                <Input
                                    id="transfer-description"
                                    placeholder="Notes for this transfer..."
                                    value={description}
                                    onChange={(e) =>
                                        setDescription(e.target.value)
                                    }
                                    maxLength={255}
                                    className="text-black"
                                />
                            </div>

                            <Button
                                type="submit"
                                className="w-full nova-gradient shadow-md shadow-primary/20"
                                disabled={isLoading}
                            >
                                {isLoading ? (
                                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                ) : null}
                                {isLoading ? 'Memproses...' : 'Kirim Transfer'}
                            </Button>
                        </form>
                    ) : (
                        <form
                            onSubmit={handlePinSubmit}
                            className="space-y-4 pt-4"
                        >
                            <div className="space-y-4 flex flex-col items-center">
                                <Label
                                    htmlFor="action-transfer-pin"
                                    className="text-black text-center w-full"
                                >
                                    PIN Transaksi
                                </Label>
                                <Input
                                    id="action-transfer-pin"
                                    type="password"
                                    inputMode="numeric"
                                    maxLength={6}
                                    className={`text-center text-3xl tracking-[0.5em] w-full max-w-[240px] h-14 ${transferError ? 'border-destructive focus-visible:ring-destructive/50' : ''}`}
                                    placeholder="••••••"
                                    value={pin}
                                    onChange={(e) => {
                                        const val = e.target.value.replace(
                                            /[^0-9]/g,
                                            '',
                                        );
                                        setPin(val);
                                        setTransferError('');
                                    }}
                                    required
                                />
                                {transferError && (
                                    <p className="text-xs text-red-500 font-bold flex items-center animate-in fade-in slide-in-from-top-1">
                                        <span className="bg-red-50 text-red-500 p-0.5 rounded-full mr-2">
                                            !
                                        </span>
                                        {transferError}
                                    </p>
                                )}
                            </div>

                            <div className="pt-2 flex flex-col gap-3">
                                <Button
                                    type="submit"
                                    className="w-full nova-gradient shadow-md shadow-primary/20"
                                    disabled={isLoading || pin.length !== 6}
                                >
                                    {isLoading ? (
                                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                    ) : null}
                                    {isLoading
                                        ? 'Memverifikasi...'
                                        : 'Konfirmasi Transfer'}
                                </Button>
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => setTransferStep('form')}
                                    className="w-full text-black"
                                    disabled={isLoading}
                                >
                                    Kembali
                                </Button>
                            </div>
                        </form>
                    )}
                </DialogContent>
            </Dialog>

            <ErrorModal />
            <SuccessModal />
        </>
    );
}
