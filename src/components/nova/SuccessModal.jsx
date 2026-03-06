import { useStore } from '@/lib/store';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { CheckCircle2 } from 'lucide-react';

export function SuccessModal() {
    const { successModal, setSuccessModal } = useStore();

    const handleClose = () => {
        setSuccessModal({ isOpen: false });
    };

    return (
        <Dialog open={successModal.isOpen} onOpenChange={handleClose}>
            <DialogContent className="sm:max-w-md border-gray-200 bg-white text-black p-0 overflow-hidden">
                <div className="bg-green-50/50 pt-8 pb-6 flex flex-col items-center justify-center border-b border-green-100">
                    <div className="rounded-full bg-green-100 p-3 mb-4 ring-8 ring-green-50">
                        <CheckCircle2 className="w-12 h-12 text-green-600" />
                    </div>
                    <DialogTitle className="text-xl font-bold text-gray-900 text-center">
                        {successModal.title}
                    </DialogTitle>
                </div>

                <div className="p-6 space-y-6">
                    <DialogDescription className="text-center text-gray-600">
                        {successModal.message}
                    </DialogDescription>

                    {(successModal.amount || successModal.recipient) && (
                        <div className="bg-gray-50 rounded-xl p-4 space-y-3">
                            {successModal.amount && (
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-500">
                                        Nominal Transfer
                                    </span>
                                    <span className="font-mono font-bold text-lg text-gray-900">
                                        Rp{' '}
                                        {new Intl.NumberFormat('id-ID').format(
                                            successModal.amount,
                                        )}
                                    </span>
                                </div>
                            )}
                            {successModal.recipient && (
                                <div className="flex justify-between items-center pt-2 border-t border-gray-200">
                                    <span className="text-sm text-gray-500">
                                        Nomor Tujuan
                                    </span>
                                    <span className="font-semibold text-gray-900">
                                        {successModal.recipient}
                                    </span>
                                </div>
                            )}
                        </div>
                    )}

                    <Button
                        onClick={handleClose}
                        className="w-full h-12 text-base font-semibold bg-green-600 hover:bg-green-700 text-white shadow-md shadow-green-600/20"
                    >
                        Tutup
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}
