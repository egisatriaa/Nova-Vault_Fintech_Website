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
import { Loader2, Edit3 } from 'lucide-react';

export function QuickTransfer() {
    const { transferFund, verifyPin, showError, showSuccess } = useStore();

    const [isOpen, setIsOpen] = useState(false);
    const [step, setStep] = useState('form');
    const [pin, setPin] = useState('');
    const [amount, setAmount] = useState('');
    const [error, setError] = useState('');
    const [recipient, setRecipient] = useState('');
    const [description, setDescription] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const resetForms = () => {
        setAmount('');
        setError('');
        setRecipient('');
        setDescription('');
        setPin('');
        setStep('form');
        setIsLoading(false);
    };

    const handleTransfer = async (e) => {
        e.preventDefault();
        setError('');
        const value = parseFloat(amount);

        if (!recipient.trim()) {
            toast.error('Harap masukkan nomor rekening tujuan');
            return;
        }

        if (isNaN(value) || value < 10000) {
            const err = 'Minimum transfer adalah Rp 10.000';
            setError(err);
            toast.error(err);
            return;
        }

        setStep('pin');
    };

    const handlePinSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (pin.length !== 6) {
            setError('PIN harus 6 digit');
            return;
        }

        setIsLoading(true);

        try {
            await verifyPin(pin);
            // If PIN verified, proceed with transfer
            const value = parseFloat(amount);
            await transferFund(value, recipient, description);
            setIsOpen(false);
            resetForms();
            showSuccess(
                `Transaksi kilat berhasil! Dana telah dikirim.`,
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
            setError(errorMessage);
            if (errorMessage !== 'PIN salah') {
                showError(errorMessage, 'Transfer Gagal');
            }
        } finally {
            setIsLoading(false);
        }
    };

    const dummyContacts = [
        {
            name: 'Robert',
            img: 'https://ui-avatars.com/api/?name=Robert&background=random',
        },
        {
            name: 'Anton',
            img: 'https://ui-avatars.com/api/?name=Anton&background=random',
        },
        {
            name: 'Jake',
            img: 'https://ui-avatars.com/api/?name=Jake&background=random',
        },
        {
            name: 'Chris',
            img: 'https://ui-avatars.com/api/?name=Chris&background=random',
        },
    ];

    return (
        <div className="bg-card/30 rounded-2xl p-6 border border-border/50 shadow-sm relative overflow-hidden group">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-base font-semibold text-foreground">
                    Transfer Kilat
                </h3>
                <button className="text-muted-foreground hover:text-foreground transition-colors">
                    <Edit3 className="w-4 h-4" />
                </button>
            </div>

            <Dialog
                open={isOpen}
                onOpenChange={(open) => {
                    setIsOpen(open);
                    if (!open) resetForms();
                }}
            >
                <div className="flex items-center justify-between gap-2 overflow-x-auto pb-2 scrollbar-hide">
                    {dummyContacts.map((contact, idx) => (
                        <DialogTrigger asChild key={idx}>
                            <div className="flex flex-col items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity min-w-[50px]">
                                <img
                                    src={contact.img}
                                    alt={contact.name}
                                    className="w-10 h-10 rounded-full object-cover border-2 border-border/50"
                                />
                                <span className="text-[11px] font-semibold text-muted-foreground">
                                    {contact.name}
                                </span>
                            </div>
                        </DialogTrigger>
                    ))}
                    <DialogTrigger asChild>
                        <div className="flex flex-col items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity min-w-[50px]">
                            <div className="w-10 h-10 rounded-full border-2 border-dashed border-border flex items-center justify-center text-muted-foreground hover:border-primary hover:text-primary transition-colors">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="16"
                                    height="16"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M5 12h14" />
                                    <path d="M12 5v14" />
                                </svg>
                            </div>
                            <span className="text-[11px] font-semibold text-muted-foreground">
                                Kirim
                            </span>
                        </div>
                    </DialogTrigger>
                </div>

                {/* Transfer Modal */}
                <DialogContent className="sm:max-w-md border-gray-200 bg-white text-black">
                    <DialogHeader>
                        <DialogTitle className="text-black">
                            {step === 'form' ? 'Kirim Uang' : 'Verifikasi PIN'}
                        </DialogTitle>
                        <DialogDescription>
                            {step === 'form'
                                ? 'Kirim saldo ke pengguna lain dengan aman.'
                                : 'Masukkan 6 digit PIN transaksi Anda.'}
                        </DialogDescription>
                    </DialogHeader>

                    {step === 'form' ? (
                        <form
                            onSubmit={handleTransfer}
                            className="space-y-4 pt-4"
                        >
                            <div className="space-y-2">
                                <Label
                                    htmlFor="recipient"
                                    className="text-black"
                                >
                                    Nomor Rekening Tujuan
                                </Label>
                                <Input
                                    id="recipient"
                                    placeholder="penerima"
                                    value={recipient}
                                    onChange={(e) =>
                                        setRecipient(e.target.value)
                                    }
                                    required
                                />
                            </div>
                            <div className="space-y-4">
                                <Label
                                    htmlFor="transfer-amount"
                                    className="text-black"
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
                                                setError('');
                                            }}
                                            className={`h-10 text-xs font-semibold ${
                                                parseFloat(amount) === preset
                                                    ? 'bg-primary text-primary-foreground border-primary shadow-sm shadow-primary/30'
                                                    : 'hover:border-primary/50'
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
                                        className={`pl-9 font-mono text-sm ${error ? 'border-destructive focus-visible:ring-destructive/50' : ''}`}
                                        placeholder="0"
                                        value={amount}
                                        onChange={(e) => {
                                            const val = e.target.value.replace(
                                                /[^0-9]/g,
                                                '',
                                            );
                                            setAmount(val);
                                            setError('');
                                        }}
                                        required
                                    />
                                </div>

                                {error && (
                                    <p className="text-xs text-red-500 font-bold flex items-center animate-in fade-in slide-in-from-top-1">
                                        <span className="bg-red-50 text-red-500 p-0.5 rounded-full mr-2">
                                            !
                                        </span>
                                        {error}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="transfer-description">
                                    Deskripsi{' '}
                                    <span className="text-muted-foreground font-normal">
                                        (Opsional)
                                    </span>
                                </Label>
                                <Input
                                    id="transfer-description"
                                    placeholder="Catatan untuk transfer ini..."
                                    value={description}
                                    onChange={(e) =>
                                        setDescription(e.target.value)
                                    }
                                    maxLength={255}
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
                                    htmlFor="transfer-pin"
                                    className="text-black text-center w-full"
                                >
                                    PIN Transaksi
                                </Label>
                                <Input
                                    id="transfer-pin"
                                    type="password"
                                    inputMode="numeric"
                                    maxLength={6}
                                    className={`text-center text-3xl tracking-[0.5em] w-full max-w-[240px] h-14 ${error ? 'border-destructive focus-visible:ring-destructive/50' : ''}`}
                                    placeholder="••••••"
                                    value={pin}
                                    onChange={(e) => {
                                        const val = e.target.value.replace(
                                            /[^0-9]/g,
                                            '',
                                        );
                                        setPin(val);
                                        setError('');
                                    }}
                                    required
                                />
                                {error && (
                                    <p className="text-xs text-red-500 font-bold flex items-center animate-in fade-in slide-in-from-top-1">
                                        <span className="bg-red-50 text-red-500 p-0.5 rounded-full mr-2">
                                            !
                                        </span>
                                        {error}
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
                                    onClick={() => setStep('form')}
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
        </div>
    );
}
