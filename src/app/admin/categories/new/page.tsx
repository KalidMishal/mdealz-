'use client';

import { useActionState } from 'react';
import { createCategory } from '../../actions';
import { useFormStatus } from 'react-dom';
import Link from 'next/link';

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <button type="submit" className="btn btn-primary" disabled={pending}>
            {pending ? 'Saving...' : 'Create Category'}
        </button>
    );
}

export default function NewCategoryPage() {
    const [state, action] = useActionState(createCategory, null);

    return (
        <div style={{ padding: '2rem', background: '#f4f4f5', minHeight: '100vh', display: 'flex', justifyContent: 'center' }}>
            <div className="card" style={{ maxWidth: '500px', width: '100%', height: 'fit-content' }}>
                <h1 style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>Add New Category</h1>

                {state?.message && <p style={{ color: 'red', marginBottom: '1rem' }}>{state.message}</p>}

                <form action={action} className="flex flex-col gap-4">
                    <div>
                        <label className="block mb-2 font-bold">Category Name</label>
                        <input name="name" className="input" placeholder="e.g. Chargers" required />
                    </div>

                    <div>
                        <label className="block mb-2 font-bold">Image URL (Optional)</label>
                        <input name="image" className="input" placeholder="https://..." />
                    </div>

                    <div className="flex justify-between items-center mt-4">
                        <Link href="/admin/categories" className="btn btn-secondary">Cancel</Link>
                        <SubmitButton />
                    </div>
                </form>
            </div>
        </div>
    );
}
