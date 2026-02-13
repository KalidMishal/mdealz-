'use client';

import { useActionState, useState } from 'react';
import { useFormStatus } from 'react-dom';

function SubmitButton({ label }: { label: string }) {
    const { pending } = useFormStatus();
    return (
        <button type="submit" className="btn btn-primary" disabled={pending}>
            {pending ? 'Saving...' : label}
        </button>
    );
}

export default function ProductForm({ categories, initialData, action }: { categories: any[], initialData?: any, action: any }) {
    const [state, formAction] = useActionState<any, any>(action, null);
    const [imageUrl, setImageUrl] = useState(initialData?.image || '');

    return (
        <form action={formAction} className="flex flex-col gap-4 mt-8">
            {state?.message && <p className="text-red-500">{state.message}</p>}

            <div>
                <label className="block font-bold mb-1">Product Name</label>
                <input name="name" className="input" required defaultValue={initialData?.name} />
            </div>

            <div>
                <label className="block font-bold mb-1">Product Number (SKU)</label>
                <input name="productNumber" className="input" required defaultValue={initialData?.productNumber} />
            </div>

            <div className="flex gap-4">
                <div style={{ flex: 1 }}>
                    <label className="block font-bold mb-1">Price (LKR)</label>
                    <input name="price" type="number" step="0.01" className="input" required defaultValue={initialData?.price ? Number(initialData.price) : ''} />
                </div>
                <div style={{ flex: 1 }}>
                    <label className="block font-bold mb-1">Stock Quantity</label>
                    <input name="stock" type="number" className="input" required defaultValue={initialData?.stock} />
                </div>
            </div>

            <div className="flex items-center gap-2 mt-2">
                <input
                    type="checkbox"
                    name="isVisible"
                    id="isVisible"
                    defaultChecked={initialData?.isVisible !== false}
                />
                <label htmlFor="isVisible" className="font-bold">Visible on Store</label>
            </div>

            <div>
                <label className="block font-bold mb-1">Category</label>
                <select name="categoryId" className="input" required defaultValue={initialData?.categoryId || ""}>
                    <option value="" disabled>Select a Category</option>
                    {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                            {cat.name}
                        </option>
                    ))}
                </select>
            </div>

            <div>
                <label className="block font-bold mb-1">Image URL</label>
                <input
                    name="image"
                    className="input"
                    placeholder="https://..."
                    defaultValue={initialData?.image || ''}
                    onChange={(e) => setImageUrl(e.target.value)}
                />
                <p style={{ fontSize: '0.8rem', color: '#888' }}>Enter a hosted image URL. (Uploads coming soon)</p>
                {imageUrl && (
                    <div style={{ marginTop: '0.5rem' }}>
                        <img src={imageUrl} alt="Preview" style={{ maxWidth: '100%', maxHeight: '200px', borderRadius: '8px', border: '1px solid #ddd' }} />
                    </div>
                )}
            </div>

            <div>
                <label className="block font-bold mb-1">Description</label>
                <textarea name="description" className="input" style={{ minHeight: '100px' }} required defaultValue={initialData?.description} />
            </div>

            <SubmitButton label={initialData ? 'Update Product' : 'Save Product'} />
        </form>
    );
}
