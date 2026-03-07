import { create } from 'zustand';
import { apiFetch } from './api';
import { getCSRF } from './api';

const initialState = {
    user: null,
    wallet: null,
    transactions: [],
    exchangeRates: {},
    isRatesLoading: false,
    isUserLoading: true,
    isWalletLoading: true,
    isTransactionsLoading: true,
    authLoading: true,
    authError: null,
    isTopUpModalOpen: false,
    isTransferModalOpen: false,
    isSidebarOpen: false,
    isInitialLoadComplete: false,
    errorModal: {
        isOpen: false,
        title: 'Error',
        message: '',
    },
    successModal: {
        isOpen: false,
        title: 'Success',
        message: '',
        amount: null,
        recipient: null,
    },
};

export const useStore = create((set, get) => ({
    ...initialState,

    // Auth actions
    login: async (email, password) => {
        set({ authLoading: true, authError: null });

        try {
            // ambil CSRF cookie dulu
            await getCSRF();

            const response = await apiFetch('/login', {
                method: 'POST',
                body: JSON.stringify({ email, password }),
            });

            const userData = response?.data?.user;

            if (userData) {
                set({ user: userData });
            }

            await get().fetchUserAndWallet();
        } catch (error) {
            set({
                authError: error?.data?.message || 'Login failed',
                authLoading: false,
            });
            throw error;
        }
    },

    register: async (userData) => {
        set({ authLoading: true, authError: null });
        try {
            const response = await apiFetch('/register', {
                method: 'POST',
                body: JSON.stringify(userData),
            });

            // Set user immediately from register response
            if (response?.data?.user) {
                set({ user: response.data.user });
            }

            await get().fetchUserAndWallet();
        } catch (error) {
            set({
                authError: error?.data?.message || 'Registration failed',
                authLoading: false,
            });
            throw error;
        }
    },

    logout: async () => {
        try {
            await apiFetch('/logout', { method: 'POST' });
        } catch (error) {
            console.error('Logout failed', error);
        }
        set({ ...initialState, authLoading: false });
    },

    verifyPin: async (pin) => {
        try {
            const response = await apiFetch('/verify-pin', {
                method: 'POST',
                body: JSON.stringify({ pin }),
            });
            return response;
        } catch (error) {
            throw error;
        }
    },

    checkIdentity: async (data) => {
        try {
            const response = await apiFetch('/check-identity', {
                method: 'POST',
                body: JSON.stringify(data),
            });
            return response;
        } catch (error) {
            throw error;
        }
    },

    // Unified initialization flow
    initializeAuth: async () => {
        set({ authLoading: true, isUserLoading: true, isWalletLoading: true });
        try {
            // STEP 1: Always get CSRF cookie first to establish Session
            await getCSRF();

            // STEP 2: Now safe to check if user is already logged in
            await get().fetchUserAndWallet();
        } catch (error) {
            console.error('Initial auth check failed', error);
            set({
                authLoading: false,
                isUserLoading: false,
                isWalletLoading: false,
                isInitialLoadComplete: true,
            });
        } finally {
            set({ isInitialLoadComplete: true });
        }
    },

    // Fetch user and wallet data
    fetchUserAndWallet: async () => {
        set({ isUserLoading: true, isWalletLoading: true });
        try {
            const userResponse = await apiFetch('/user', { method: 'GET' });
            set({
                user: userResponse.data?.user || userResponse.data,
                isUserLoading: false,
            });

            // Fetch wallet balance
            try {
                const walletResponse = await apiFetch('/wallet', {
                    method: 'GET',
                });

                set({
                    wallet: walletResponse.data?.wallet || walletResponse.data,
                    isWalletLoading: false,
                    authLoading: false,
                    authError: null,
                });

                await get().fetchTransactions();
            } catch (walletError) {
                set({
                    isWalletLoading: false,
                    authLoading: false,
                    authError: null,
                });
            }
        } catch (error) {
            set({
                user: null,
                wallet: null,
                isUserLoading: false,
                isWalletLoading: false,
                authLoading: false,
            });
            // Don't rethrow here for initial check since 401 is expected if not logged in
            if (error.status !== 401) throw error;
        }
    },

    // Fetch transactions
    fetchTransactions: async () => {
        set({ isTransactionsLoading: true });
        try {
            const response = await apiFetch('/transactions', { method: 'GET' });

            const rawTransactions = response.data?.transactions || [];

            const formattedTxs = rawTransactions.map((tx) => {
                const typeMap = {
                    transfer: 'Transfer',
                    topup: 'Top Up',
                    withdrawal: 'Tarik Tunai',
                };

                const statusMap = {
                    success: 'Berhasil',
                    pending: 'Proses',
                    failed: 'Gagal',
                };

                return {
                    id: tx.id.toString(),
                    name: tx.description || typeMap[tx.type] || tx.type,
                    type: typeMap[tx.type] || tx.type,
                    date: new Date(tx.created_at).toLocaleDateString('id-ID'),
                    amount: tx.amount,
                    status: statusMap[tx.status] || tx.status,
                    avatar: `https://i.pravatar.cc/150?u=${tx.reference_code}`,
                    isDebit:
                        tx.is_debit !== undefined
                            ? tx.is_debit
                            : tx.type === 'transfer' ||
                              tx.type === 'withdrawal',
                };
            });

            set({ transactions: formattedTxs, isTransactionsLoading: false });
        } catch (error) {
            console.error('Failed to fetch transactions', error);
            set({ isTransactionsLoading: false });
        }
    },

    // High-level operations updated for API
    transferFund: async (
        amount,
        recipientAccountNumber,
        description = 'Transfer via Nova App',
    ) => {
        const { fetchUserAndWallet } = get();

        // Generate idempotency key
        const idempotencyKey = crypto.randomUUID();

        try {
            await apiFetch('/transfer', {
                method: 'POST',
                body: JSON.stringify({
                    to_account_number: recipientAccountNumber,
                    amount: amount,
                    description: description || 'Transfer via Nova App',
                    idempotency_key: idempotencyKey,
                }),
            });

            // Fetch updated wallet balance and transactions after transfer
            await fetchUserAndWallet();
        } catch (error) {
            throw error;
        }
    },

    topUpFund: async (amount) => {
        const idempotencyKey = crypto.randomUUID();

        try {
            const response = await apiFetch('/topup', {
                method: 'POST',
                body: JSON.stringify({
                    amount: amount,
                    idempotency_key: idempotencyKey,
                }),
            });

            return response;
        } catch (error) {
            throw error;
        }
    },

    setExchangeRates: (rates) => set({ exchangeRates: rates }),
    setRatesLoading: (isLoading) => set({ isRatesLoading: isLoading }),

    // Modal UI Actions
    setTopUpModalOpen: (isOpen) => set({ isTopUpModalOpen: isOpen }),
    setTransferModalOpen: (isOpen) => set({ isTransferModalOpen: isOpen }),
    setSidebarOpen: (isOpen) => set({ isSidebarOpen: isOpen }),
    setInitialLoadComplete: (isComplete) =>
        set({ isInitialLoadComplete: isComplete }),

    // Error Modal Actions
    setErrorModal: (config) =>
        set((state) => ({
            errorModal: { ...state.errorModal, ...config },
        })),

    showError: (message, title = 'Terjadi Kesalahan') =>
        set({
            errorModal: {
                isOpen: true,
                title,
                message,
            },
        }),

    // Success Modal Actions
    setSuccessModal: (config) =>
        set((state) => ({
            successModal: { ...state.successModal, ...config },
        })),

    showSuccess: (
        message,
        amount = null,
        recipient = null,
        title = 'Transfer Berhasil',
    ) =>
        set({
            successModal: {
                isOpen: true,
                title,
                message,
                amount,
                recipient,
            },
        }),
}));
