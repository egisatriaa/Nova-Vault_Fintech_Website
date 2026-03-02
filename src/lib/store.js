import { create } from 'zustand';

// Initial dummy data to simulate an active user
const initialState = {
    user: {
        fullName: 'Olga Bals',
        email: 'olga.b@example.com',
        phone: '+62 812-3456-7890',
        avatar: 'https://i.pravatar.cc/150?u=olga',
    },
    wallet: {
        balance: 37432.77, // USD
        idrBalance: 576400000, // Roughly in IDR for demonstration
    },
    transactions: [
        {
            id: '1',
            name: 'Gloria White',
            type: 'E-commerce',
            date: '11/10/24',
            amount: 150.0,
            status: 'Paid',
            avatar: 'https://i.pravatar.cc/150?u=gloria',
            isDebit: true,
        },
        {
            id: '2',
            name: 'Markus Reines',
            type: 'Phone credit',
            date: '09/10/24',
            amount: 49.99,
            status: 'Pending',
            avatar: 'https://i.pravatar.cc/150?u=markus',
            isDebit: true,
        },
        {
            id: '3',
            name: 'Olesya R.',
            type: 'Freelancing',
            date: '04/10/24',
            amount: 1890.0,
            status: 'Paid',
            avatar: 'https://i.pravatar.cc/150?u=olesya',
            isDebit: false,
        },
        {
            id: '4',
            name: 'Anna Smith',
            type: 'E-commerce',
            date: '02/10/24',
            amount: 80.0,
            status: 'Canceled',
            avatar: 'https://i.pravatar.cc/150?u=anna',
            isDebit: true,
        },
        {
            id: '5',
            name: 'Top-up IDR',
            type: 'Deposit',
            date: '01/10/24',
            amount: 5000.0,
            status: 'Paid',
            avatar: null,
            isDebit: false,
        },
    ],
    exchangeRates: {},
    isRatesLoading: false,
};

export const useStore = create((set, get) => ({
    ...initialState,

    // Actions
    updateBalance: (amount, type = 'credit') => {
        set((state) => {
            const newBalance =
                type === 'credit'
                    ? state.wallet.balance + amount
                    : state.wallet.balance - amount;

            return {
                wallet: { ...state.wallet, balance: newBalance },
            };
        });
    },

    addTransaction: (transaction) => {
        set((state) => ({
            transactions: [
                {
                    ...transaction,
                    id: Date.now().toString(),
                    date: new Date().toLocaleDateString('en-GB', {
                        day: '2-digit',
                        month: '2-digit',
                        year: '2-digit',
                    }),
                },
                ...state.transactions,
            ],
        }));
    },

    setExchangeRates: (rates) => set({ exchangeRates: rates }),
    setRatesLoading: (isLoading) => set({ isRatesLoading: isLoading }),

    // High-level operations
    transferFund: (amount, recipient) => {
        const { wallet, addTransaction, updateBalance } = get();

        // Server-side validation simulation
        if (amount > wallet.balance) {
            throw new Error('Insufficient funds');
        }

        updateBalance(amount, 'debit');
        addTransaction({
            name: recipient,
            type: 'Transfer',
            amount: amount,
            status: 'Paid',
            isDebit: true,
            avatar: `https://i.pravatar.cc/150?u=${recipient}`,
        });
    },

    topUpFund: (amount) => {
        const { updateBalance, addTransaction } = get();

        updateBalance(amount, 'credit');
        addTransaction({
            name: 'Top-up Wallet',
            type: 'Deposit',
            amount: amount,
            status: 'Paid',
            isDebit: false,
            avatar: null,
        });
    },
}));
