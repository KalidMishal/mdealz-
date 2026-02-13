import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { updateSession } from './lib/auth';

export async function middleware(request: NextRequest) {
    // Update session expiry if exists
    await updateSession(request);

    const path = request.nextUrl.pathname;

    // Protect /admin routes
    if (path.startsWith('/admin')) {
        // Allow public access to login, forgot-password, reset-password
        if (
            path === '/admin/login' ||
            path === '/admin/forgot-password' ||
            path.startsWith('/admin/reset-password')
        ) {
            // If already logged in, redirect to dashboard
            const session = request.cookies.get('admin_session')?.value;
            if (session && path === '/admin/login') {
                return NextResponse.redirect(new URL('/admin', request.url));
            }
            return NextResponse.next();
        }

        // Check for session cookie
        const session = request.cookies.get('admin_session')?.value;
        if (!session) {
            return NextResponse.redirect(new URL('/admin/login', request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/admin/:path*'],
};
