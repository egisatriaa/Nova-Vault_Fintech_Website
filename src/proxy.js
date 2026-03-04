import { NextResponse } from 'next/server';

export function proxy(request) {
    // Sanctum sets `laravel_session` and `XSRF-TOKEN` or a custom `auth_token`
    const hasSession =
        request.cookies.has('laravel_session') ||
        request.cookies.has('auth_token');

    const isAuthPage =
        request.nextUrl.pathname.startsWith('/login') ||
        request.nextUrl.pathname.startsWith('/signup');

    // Protect application routes: Redirect unauthenticated users to login
    if (!hasSession && !isAuthPage && request.nextUrl.pathname !== '/') {
        return NextResponse.redirect(new URL('/login', request.url));
    }

    // Redirect already authenticated users away from auth pages to dashboard
    if (hasSession && isAuthPage) {
        return NextResponse.redirect(new URL('/dashboard', request.url));
    }

    return NextResponse.next();
}

export const config = {
    // Matcher configures which routes the proxy runs on.
    matcher: [
        '/dashboard/:path*',
        '/transactions/:path*',
        '/exchange/:path*',
        '/login',
        '/signup',
    ],
};
