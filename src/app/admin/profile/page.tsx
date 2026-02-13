'use client';

import { useActionState } from 'react';
import { resetPassword } from '../actions';
import Link from 'next/link';
import { useFormStatus } from 'react-dom';

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <button type="submit" className="btn btn-primary" disabled={pending}>
            {pending ? 'Updating...' : 'Update Password'}
        </button>
    );
}

export default function ProfilePage() {
    const [state, formAction] = useActionState<any, any>(resetPassword, null);

    return (
        <div style={{ padding: '2rem', background: '#f4f4f5', minHeight: '100vh' }}>
            <div style={{ maxWidth: '600px', margin: '0 auto' }}>
                <div className="flex justify-between items-center mb-8">
                    <h1>Admin Profile</h1>
                    <Link href="/admin" className="btn btn-secondary">Back to Dashboard</Link>
                </div>

                <div className="card" style={{ padding: '2rem' }}>
                    <h2 style={{ marginBottom: '1rem' }}>Change Password</h2>
                    <p style={{ marginBottom: '1.5rem', color: '#666' }}>
                        Update your administrator password here. (Mock functionality)
                    </p>

                    {state?.success && (
                        <div style={{ background: '#d4edda', color: '#155724', padding: '1rem', borderRadius: '4px', marginBottom: '1rem' }}>
                            Password updated successfully!
                        </div>
                    )}

                    <form action={formAction} className="flex flex-col gap-4">
                        <div>
                            <label className="block font-bold mb-1">Current Password</label>
                            <input type="password" name="currentPassword" className="input" required />
                        </div>
                        <div>
                            <label className="block font-bold mb-1">New Password</label>
                            <input type="password" name="newPassword" className="input" required />
                        </div>
                        <div>
                            <label className="block font-bold mb-1">Confirm New Password</label>
                            <input type="password" name="confirmPassword" className="input" required />
                        </div>

                        <SubmitButton />
                    </form>
                </div>
            </div>
        </div>
    );
}
