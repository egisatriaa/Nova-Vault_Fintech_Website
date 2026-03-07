const API_BASE_URL =
    process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

// Derive BACKEND_URL from API_BASE_URL if not explicitly provided
// This prevents CSRF requests from defaulting to localhost in production
const deriveBackendUrl = (apiUrl) => {
    try {
        const url = new URL(apiUrl);
        // If the URL ends with /api, remove it to get the base domain
        return url.origin;
    } catch (e) {
        return 'http://localhost:8000';
    }
};

const BACKEND_URL =
    process.env.NEXT_PUBLIC_BACKEND_URL || deriveBackendUrl(API_BASE_URL);

export const fetchCsrfCookie = async () => {
    return fetch(`${BACKEND_URL}/sanctum/csrf-cookie`, {
        method: 'GET',
        headers: {
            Accept: 'application/json',
        },
        credentials: 'include',
    });
};

export const apiFetch = async (endpoint, options = {}) => {
    const defaultHeaders = {
        Accept: 'application/json',
        'Content-Type': 'application/json',
    };

    const config = {
        ...options,
        headers: {
            ...defaultHeaders,
            ...options.headers,
        },
        credentials: 'include',
    };

    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);

    // Attempt to parse JSON response
    let data;
    try {
        const text = await response.text();
        data = text ? JSON.parse(text) : null;
    } catch (e) {
        data = null;
    }

    if (!response.ok) {
        // If the error is 401 and not from a manual login action, we can suppress the loud console error
        // to keep the frontend clean on initial load for unauthenticated users.
        const error = new Error(
            data?.message || `API Error: ${response.status}`,
        );
        error.status = response.status;
        error.data = data || { message: 'An error occurred' };
        throw error;
    }

    return data;
};
