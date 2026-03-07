import React, { useState } from 'react';
import authService from '@/lib/authService';

const AuthExample = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [status, setStatus] = useState('Idle');
    const [error, setError] = useState(null);

    const handleLogin = async (e) => {
        e.preventDefault();
        setStatus('Logging in...');
        setError(null);

        try {
            // authService.login internally calls initCsrf()
            const data = await authService.login(email, password);
            setStatus('Logged in successfully!');
            console.log('User data:', data);
        } catch (err) {
            setStatus('Login failed');
            setError(err.response?.data?.message || err.message);
            console.error('Login error:', err);
        }
    };

    const handleCheckIdentity = async () => {
        setStatus('Checking identity...');
        try {
            const data = await authService.checkIdentity({
                id_card_number: '1234567890',
            });
            setStatus('Identity verified!');
            console.log('Identity data:', data);
        } catch (err) {
            setStatus('Identity check failed');
            setError(err.response?.data?.message || err.message);
        }
    };

    return (
        <div className="p-4 border rounded-lg shadow-sm bg-white dark:bg-zinc-900">
            <h2 className="text-xl font-bold mb-4">Auth & CSRF Demo</h2>

            <form onSubmit={handleLogin} className="space-y-3 mb-6">
                <div>
                    <label className="block text-sm font-medium mb-1">
                        Email
                    </label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3 py-2 border rounded"
                        placeholder="user@example.com"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium mb-1">
                        Password
                    </label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-3 py-2 border rounded"
                        placeholder="••••••••"
                    />
                </div>
                <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                >
                    Login (with CSRF)
                </button>
            </form>

            <div className="flex gap-2 mb-4">
                <button
                    onClick={handleCheckIdentity}
                    className="bg-zinc-200 dark:bg-zinc-800 px-4 py-2 rounded"
                >
                    Test Identity Check
                </button>
            </div>

            <div className="mt-4 p-3 rounded bg-zinc-100 dark:bg-zinc-800 text-sm">
                <p>
                    <strong>Status:</strong> {status}
                </p>
                {error && (
                    <p className="text-red-500 mt-1">
                        <strong>Error:</strong> {error}
                    </p>
                )}
            </div>
        </div>
    );
};

export default AuthExample;
