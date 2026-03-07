import axios from 'axios';

const API_BASE_URL =
    process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';
const BACKEND_URL =
    process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8000';

const axiosConfig = {
    withCredentials: true,
    headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
    },
    // Laravel Sanctum defaults for reading from cookies
    xsrfCookieName: 'XSRF-TOKEN',
    xsrfHeaderName: 'X-XSRF-TOKEN',
};

// Instance for /api routes
const apiClient = axios.create({
    ...axiosConfig,
    baseURL: API_BASE_URL,
});

// Instance for web routes (login, register, sanctum, check-identity, etc.)
export const webClient = axios.create({
    ...axiosConfig,
    baseURL: BACKEND_URL,
});

const transformError = (error) => {
    if (error.response) {
        // Transform Axios error to look like the old apiFetch error for compatibility
        const newError = new Error(
            error.response.data?.message || error.message,
        );
        newError.status = error.response.status;
        newError.data = error.response.data;
        return Promise.reject(newError);
    }
    return Promise.reject(error);
};

apiClient.interceptors.response.use((response) => response, transformError);
webClient.interceptors.response.use((response) => response, transformError);

/**
 * Initialize CSRF protection for Sanctum
 * Calls /sanctum/csrf-cookie
 */
export const initCsrf = async () => {
    return await webClient.get('/sanctum/csrf-cookie');
};

export default apiClient;
