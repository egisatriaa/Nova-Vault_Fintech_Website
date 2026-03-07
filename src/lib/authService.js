import apiClient, { webClient, initCsrf } from './apiClient';

/**
 * Authentication Service
 * Handles all authentication and user-related API calls
 */
const authService = {
    /**
     * Initialize CSRF protection
     */
    initCsrf,

    /**
     * Login user
     */
    login: async (email, password) => {
        await initCsrf();
        const response = await webClient.post('/login', { email, password });
        return response.data;
    },

    /**
     * Register user
     */
    register: async (userData) => {
        await initCsrf();
        const response = await webClient.post('/register', userData);
        return response.data;
    },

    /**
     * Logout user
     */
    logout: async () => {
        const response = await webClient.post('/logout');
        return response.data;
    },

    /**
     * Check user identity (step 1 of sensitive flows)
     */
    checkIdentity: async (data) => {
        await initCsrf();
        const response = await webClient.post('/check-identity', data);
        return response.data;
    },

    /**
     * Verify PIN (step 2 of sensitive flows)
     */
    verifyPin: async (pin) => {
        const response = await webClient.post('/verify-pin', { pin });
        return response.data;
    },

    /**
     * Get current user profile
     */
    getUser: async () => {
        const response = await apiClient.get('/user');
        return response.data;
    },

    /**
     * Get wallet details
     */
    getWallet: async () => {
        const response = await apiClient.get('/wallet');
        return response.data;
    },

    /**
     * Get transaction history
     */
    getTransactions: async () => {
        const response = await apiClient.get('/transactions');
        return response.data;
    },

    /**
     * Transfer funds
     */
    transferFund: async (transferData) => {
        const response = await apiClient.post('/transfer', transferData);
        return response.data;
    },

    /**
     * Top up funds
     */
    topUpFund: async (amount, idempotencyKey) => {
        const response = await apiClient.post('/topup', {
            amount,
            idempotency_key: idempotencyKey,
        });
        return response.data;
    },
};

export default authService;
