'use client';

import { useActionState } from 'react';
import { forgotPassword } from '../actions'; // Verify import path
import { useFormStatus } from 'react-dom';
import Link from 'next/link';

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }} disabled={pending}>
            {pending ? 'Sending Link...' : 'Send Reset Link'}
        </button>
    );
}

export default function ForgotPasswordPage() {
    const [state, action] = useActionState(forgotPassword, null);

    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f4f4f5' }}>
            <div className="card" style={{ padding: '2rem', width: '100%', maxWidth: '400px' }}>
                <h1 style={{ textAlign: 'center', marginBottom: '1rem', color: 'var(--primary)' }}>Forgot Password</h1>
                <p style={{ textAlign: 'center', marginBottom: '2rem', color: '#666', fontSize: '0.9rem' }}>
                    Enter your email address and we'll send you a link to reset your password.
                </p>

                {state?.message && (
                    <div style={{
                        color: state.success ? 'green' : 'red',
                        marginBottom: '1rem',
                        textAlign: 'center',
                        fontSize: '0.9rem',
                        background: state.success ? '#d1fae5' : '#fee2e2',
                        padding: '1rem',
                        borderRadius: '4px'
                    }}>
                        {state.message}
                    </div>
                )}

                <form action={action} className="flex flex-col gap-4">
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Email Address</label>
                        <input name="email" type="email" className="input" placeholder="admin@example.com" required />
                    </div>

                    <SubmitButton />

                    <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                        <Link href="/admin/login" style={{ fontSize: '0.9rem', color: '#888', textDecoration: 'none' }}>Back to Login</Link>
                    </div>
                </form>
            </div>
        </div>
    );
}
