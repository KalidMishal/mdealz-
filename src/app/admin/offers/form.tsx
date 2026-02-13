'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';

function SubmitButton({ label }: { label: string }) {
    const { pending } = useFormStatus();
    return (
        <button type="submit" className="btn btn-primary" disabled={pending}>
            {pending ? 'Saving...' : label}
        </button>
    );
}

export default function OfferForm({ initialData, action }: { initialData?: any, action: any }) {
    const [state, formAction] = useActionState<any, any>(action, null);

    // Format Date for Input keys (YYYY-MM-DD)
    const formatDate = (date?: Date | null) => {
        if (!date) return '';
        return date.toISOString().split('T')[0];
    };

    return (
        <form action={formAction} className="flex flex-col gap-4 mt-8">
            {state?.message && <p className="text-red-500">{state.message}</p>}

            <div>
                <label className="block font-bold mb-1">Offer Title</label>
                <input name="title" className="input" required defaultValue={initialData?.title} />
            </div>

            <div className="flex gap-4">
                <div style={{ flex: 1 }}>
                    <label className="block font-bold mb-1">Valid From</label>
                    <input
                        name="validFrom"
                        type="date"
                        className="input"
                        defaultValue={formatDate(initialData?.validFrom)}
                    />
                </div>
                <div style={{ flex: 1 }}>
                    <label className="block font-bold mb-1">Valid Until</label>
                    <input
                        name="validUntil"
                        type="date"
                        className="input"
                        defaultValue={formatDate(initialData?.validUntil)}
                    />
                </div>
            </div>

            <div>
                <label className="block font-bold mb-1">Image URL</label>
                <input name="image" className="input" placeholder="https://..." defaultValue={initialData?.image || ''} />
            </div>

            <div>
                <label className="block font-bold mb-1">Description</label>
                <textarea name="description" className="input" style={{ minHeight: '100px' }} defaultValue={initialData?.description} />
            </div>

            <div className="flex items-center gap-2 mt-2">
                <input
                    type="checkbox"
                    name="isActive"
                    id="isActive"
                    defaultChecked={initialData?.isActive !== false}
                />
                <label htmlFor="isActive" className="font-bold">Active</label>
            </div>

            <SubmitButton label={initialData ? 'Update Offer' : 'Create Offer'} />
        </form>
    );
}
