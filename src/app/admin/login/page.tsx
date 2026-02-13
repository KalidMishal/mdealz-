'use client';

import { useActionState } from 'react';
import { adminLogin } from '../actions';
import { useFormStatus } from 'react-dom';
import Link from 'next/link';

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }} disabled={pending}>
            {pending ? 'Logging in...' : 'Login'}
        </button>
    );
}

export default function LoginPage() {
    const [state, action] = useActionState(adminLogin, null);

    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f4f4f5' }}>
            <div className="card" style={{ padding: '2rem', width: '100%', maxWidth: '400px' }}>
                <h1 style={{ textAlign: 'center', marginBottom: '2rem', color: 'var(--primary)' }}>Admin Login</h1>

                {state?.message && (
                    <div style={{ color: 'red', marginBottom: '1rem', textAlign: 'center', fontSize: '0.9rem' }}>
                        {state.message}
                    </div>
                )}

                <form action={action} className="flex flex-col gap-4">
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Email Address</label>
                        <input name="email" type="email" className="input" placeholder="admin@example.com" required />
                    </div>

                    <div>
                        <div className="flex justify-between items-center mb-2">
                            <label style={{ fontWeight: 600 }}>Password</label>
                            <Link href="/admin/forgot-password" style={{ fontSize: '0.8rem', color: 'var(--primary)', textDecoration: 'none' }}>
                                Forgot Password?
                            </Link>
                        </div>
                        <input name="password" type="password" className="input" placeholder="••••••" required />
                    </div>

                    <SubmitButton />
                </form>
            </div>
        </div>
    );
}
