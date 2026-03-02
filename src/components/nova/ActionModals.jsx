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

export function ActionModals() {
    const { topUpFund, transferFund } = useStore();

    // Local UI State
    const [isTopUpOpen, setIsTopUpOpen] = useState(false);
    const [isTransferOpen, setIsTransferOpen] = useState(false);

    // Form States
    const [amount, setAmount] = useState('');
    const [recipient, setRecipient] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    // Reset handlers
    const resetForms = () => {
        setAmount('');
        setRecipient('');
        setIsLoading(false);
    };

    const handleTopUp = async (e) => {
        e.preventDefault();
        const value = parseFloat(amount);

        if (isNaN(value) || value <= 0) {
            toast.error('Please enter a valid amount');
            return;
        }

        setIsLoading(true);
        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, 800));

        topUpFund(value);
        setIsLoading(false);
        setIsTopUpOpen(false);
        resetForms();
        toast.success(`Successfully topped up $${value.toFixed(2)}`);
    };

    const handleTransfer = async (e) => {
        e.preventDefault();
        const value = parseFloat(amount);

        if (!recipient.trim()) {
            toast.error('Please enter a recipient name');
            return;
        }

        if (isNaN(value) || value <= 0) {
            toast.error('Please enter a valid amount');
            return;
        }

        setIsLoading(true);
        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, 800));

        try {
            transferFund(value, recipient);
            setIsTransferOpen(false);
            resetForms();
            toast.success(
                `Successfully transferred $${value.toFixed(2)} to ${recipient}`,
            );
        } catch (error) {
            // This catches the 'Insufficient funds' error thrown by Zustand store
            toast.error(`Transfer failed: ${error.message}`);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="grid grid-cols-2 gap-4">
            {/* Top Up Modal */}
            <Dialog
                open={isTopUpOpen}
                onOpenChange={(open) => {
                    setIsTopUpOpen(open);
                    if (!open) resetForms();
                }}
            >
                <DialogTrigger asChild>
                    <Button
                        variant="outline"
                        className="h-12 bg-background/50 hover:bg-background border-border/50 shadow-sm transition-all"
                    >
                        <PlusCircle className="w-4 h-4 mr-2" />
                        Top Up
                    </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md border-border/50 bg-card/95 backdrop-blur-xl">
                    <DialogHeader>
                        <DialogTitle>Top Up Wallet</DialogTitle>
                        <DialogDescription>
                            Add funds to your Nova Wallet balance.
                        </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleTopUp} className="space-y-4 pt-4">
                        <div className="space-y-2">
                            <Label htmlFor="topup-amount">Amount (USD)</Label>
                            <Input
                                id="topup-amount"
                                type="number"
                                step="0.01"
                                placeholder="0.00"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                min="1"
                                required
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
                            {isLoading ? 'Processing...' : 'Confirm Top Up'}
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
                <DialogTrigger asChild>
                    <Button className="h-12 nova-gradient shadow-md shadow-primary/20 hover:opacity-90 transition-opacity">
                        <ArrowUpRight className="w-4 h-4 mr-2" />
                        Transfer
                    </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md border-border/50 bg-card/95 backdrop-blur-xl">
                    <DialogHeader>
                        <DialogTitle>Transfer Funds</DialogTitle>
                        <DialogDescription>
                            Send money securely to another user.
                        </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleTransfer} className="space-y-4 pt-4">
                        <div className="space-y-2">
                            <Label htmlFor="recipient">Recipient Name</Label>
                            <Input
                                id="recipient"
                                placeholder="e.g. John Doe"
                                value={recipient}
                                onChange={(e) => setRecipient(e.target.value)}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="transfer-amount">
                                Amount (USD)
                            </Label>
                            <Input
                                id="transfer-amount"
                                type="number"
                                step="0.01"
                                placeholder="0.00"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                min="1"
                                required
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
                            {isLoading ? 'Processing...' : 'Send Transfer'}
                        </Button>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    );
}
