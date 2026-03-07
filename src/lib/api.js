const getApiBaseUrl = () => {
    const url = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';
    // If user provided domain only, append /api
    if (url.startsWith('http') && !url.includes('/api')) {
        return `${url.replace(/\/$/, '')}/api`;
    }
    return url;
};

const API_BASE_URL = getApiBaseUrl();

const BACKEND_URL =
    process.env.NEXT_PUBLIC_BACKEND_URL ||
    (API_BASE_URL.includes('/api')
        ? API_BASE_URL.replace('/api', '')
        : 'http://localhost:8000');

// Routes that live in web.php (no /api prefix)
const webRoutes = [
    '/login',
    '/register',
    '/logout',
    '/check-identity',
    '/verify-pin',
    '/sanctum/csrf-cookie',
];

const getCsrfToken = () => {
    if (typeof document === 'undefined') return null;
    const cookie = document.cookie
        .split('; ')
        .find((row) => row.startsWith('XSRF-TOKEN='));
    return cookie ? decodeURIComponent(cookie.split('=')[1]) : null;
};

export const apiFetch = async (endpoint, options = {}) => {
    const csrfToken = getCsrfToken();

    // Choose base URL based on route type
    const isWebRoute = webRoutes.some((route) => endpoint.startsWith(route));
    const baseUrl = isWebRoute ? BACKEND_URL : API_BASE_URL;

    const defaultHeaders = {
        Accept: 'application/json',
        'Content-Type': 'application/json',
    };

    if (csrfToken) {
        defaultHeaders['X-XSRF-TOKEN'] = csrfToken;
    }

    const config = {
        ...options,
        headers: {
            ...defaultHeaders,
            ...options.headers,
        },
        credentials: 'include',
    };

    const response = await fetch(`${baseUrl}${endpoint}`, config);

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

export const getCSRF = async () => {
    await fetch(`${BACKEND_URL}/sanctum/csrf-cookie`, {
        credentials: 'include',
        headers: {
            Accept: 'application/json',
        },
    });
};
