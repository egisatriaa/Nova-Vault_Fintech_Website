'use client';

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useStore } from '@/lib/store';
import { AlertCircle } from 'lucide-react';

export function ErrorModal() {
    const { errorModal, setErrorModal } = useStore();

    const handleClose = () => {
        setErrorModal({ isOpen: false });
    };

    return (
        <Dialog
            open={errorModal.isOpen}
            onOpenChange={(open) => setErrorModal({ isOpen: open })}
        >
            <DialogContent className="sm:max-w-md border-2 border-[#ffccd2] bg-[#fff5f6] shadow-xl">
                <DialogHeader className="flex flex-col items-center gap-4 text-center">
                    <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center text-red-500">
                        <AlertCircle className="w-10 h-10" />
                    </div>
                    <div className="space-y-1">
                        <DialogTitle className="text-xl font-display font-bold text-[#b91c1c]">
                            {errorModal.title || 'Terjadi Kesalahan'}
                        </DialogTitle>
                        <DialogDescription className="text-red-600 font-bold">
                            {errorModal.message ||
                                'Mohon maaf, permintaan Anda tidak dapat diproses saat ini.'}
                        </DialogDescription>
                    </div>
                </DialogHeader>
                <DialogFooter className="sm:justify-center mt-4">
                    <Button
                        type="button"
                        variant="destructive"
                        className="w-full sm:w-32 rounded-xl text-red-700 border-1 border-red-700 hover:scale-105 transition-all duration-200 hover:text-red-400"
                        onClick={handleClose}
                    >
                        Tutup
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
