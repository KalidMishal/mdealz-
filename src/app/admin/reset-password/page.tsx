'use client';

import { useActionState } from 'react';
import { resetPassword } from '../actions';
import { useFormStatus } from 'react-dom';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }} disabled={pending}>
            {pending ? 'Resetting...' : 'Reset Password'}
        </button>
    );
}

import { Suspense } from 'react';

function ResetPasswordContent() {
    const [state, action] = useActionState(resetPassword, null);
    const searchParams = useSearchParams();
    const token = searchParams.get('token');

    if (!token && !state?.success) {
        return (
            <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f4f4f5' }}>
                <div className="card" style={{ padding: '2rem', width: '100%', maxWidth: '400px', textAlign: 'center' }}>
                    <h1 style={{ color: 'red', marginBottom: '1rem' }}>Invalid Request</h1>
                    <p>Missing reset token.</p>
                    <Link href="/admin/login" className="btn btn-secondary" style={{ marginTop: '1rem', display: 'inline-block' }}>Back to Login</Link>
                </div>
            </div>
        );
    }

    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f4f4f5' }}>
            <div className="card" style={{ padding: '2rem', width: '100%', maxWidth: '400px' }}>
                <h1 style={{ textAlign: 'center', marginBottom: '2rem', color: 'var(--primary)' }}>Reset Password</h1>

                {state?.success ? (
                    <div style={{ textAlign: 'center' }}>
                        <div style={{ color: 'green', marginBottom: '1rem', fontSize: '1.1rem' }}>
                            ✅ Password Reset Successfully!
                        </div>
                        <Link href="/admin/login" className="btn btn-primary" style={{ display: 'inline-block', width: '100%' }}>
                            Login Now
                        </Link>
                    </div>
                ) : (
                    <>
                        {state?.message && (
                            <div style={{ color: 'red', marginBottom: '1rem', textAlign: 'center', fontSize: '0.9rem' }}>
                                {state.message}
                            </div>
                        )}

                        <form action={action} className="flex flex-col gap-4">
                            <input type="hidden" name="token" value={token || ''} />

                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>New Password</label>
                                <input name="password" type="password" className="input" placeholder="••••••" required minLength={6} />
                            </div>

                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Confirm Password</label>
                                <input name="confirmPassword" type="password" className="input" placeholder="••••••" required minLength={6} />
                            </div>

                            <SubmitButton />
                        </form>
                    </>
                )}
            </div>
        </div>
    );
}

export default function ResetPasswordPage() {
    return (
        <Suspense fallback={<div className="p-4 text-center">Loading...</div>}>
            <ResetPasswordContent />
        </Suspense>
    );
}
