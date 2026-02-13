'use client';

import { useState } from 'react';
import { submitCartOrder } from '../app/actions';
import { CartItem } from '../context/CartContext';
import { useCart } from '../context/CartContext';

interface CartOrderModalProps {
    items: CartItem[];
    total: number;
    isOpen: boolean;
    onClose: () => void;
}

export default function CartOrderModal({ items, total, isOpen, onClose }: CartOrderModalProps) {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const { clearCart } = useCart();

    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

    if (!isOpen) return null;

    async function handleSubmit(formData: FormData) {
        setLoading(true);

        // Prepare bulk order details
        const orderDetails = items.map(i => `${i.name} (${i.productNumber}) x${i.quantity}`).join('\n');

        formData.append('orderDetails', orderDetails);
        formData.append('total', total.toString());
        formData.append('itemCount', totalItems.toString());

        const result = await submitCartOrder(formData);
        setLoading(false);

        if (result.success) {
            setSuccess(true);
            clearCart(); // Clear cart on successful order
            setTimeout(() => {
                onClose();
                setSuccess(false);
            }, 5000);
        } else {
            alert('Failed to place order. Please try again or contact us on WhatsApp.');
        }
    }

    return (
        <div style={{
            position: 'fixed',
            top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000
        }} onClick={onClose}>
            <div
                className="card"
                style={{ width: '90%', maxWidth: '500px', padding: '2rem', background: 'white', maxHeight: '90vh', overflowY: 'auto' }}
                onClick={e => e.stopPropagation()}
            >
                <div className="flex justify-between items-center mb-4">
                    <div>
                        <h2 style={{ fontSize: '1.25rem' }}>Checkout Order</h2>
                        <span style={{ fontSize: '0.85rem', color: '#666' }}>{totalItems} Items - LKR {total.toLocaleString()}</span>
                    </div>
                    <button onClick={onClose} style={{ border: 'none', background: 'transparent', fontSize: '1.5rem', cursor: 'pointer' }}>&times;</button>
                </div>

                {success ? (
                    <div style={{ textAlign: 'center', padding: '2rem', color: '#065f46', background: '#d1fae5', borderRadius: '8px' }}>
                        <h3 style={{ marginBottom: '0.5rem' }}>✅ Order Placed!</h3>
                        <p>We have received your bulk order. We will contact you soon via phone to confirm delivery.</p>
                    </div>
                ) : (
                    <form action={handleSubmit} className="flex flex-col gap-3">
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 600, fontSize: '0.9rem' }}>Full Name <span style={{ color: 'red' }}>*</span></label>
                            <input name="name" className="input" required placeholder="John Doe" />
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 600, fontSize: '0.9rem' }}>Phone Number <span style={{ color: 'red' }}>*</span></label>
                            <input name="phone" className="input" required placeholder="07x xxxxxxx" />
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 600, fontSize: '0.9rem' }}>Home Address <span style={{ color: 'red' }}>*</span></label>
                            <textarea name="address" className="input" required placeholder="No. 123, Street Name..." rows={2} />
                        </div>

                        <div className="flex gap-4">
                            <div style={{ flex: 1 }}>
                                <label style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 600, fontSize: '0.9rem' }}>Postal Code <span style={{ color: 'red' }}>*</span></label>
                                <input name="postalCode" className="input" required placeholder="12345" />
                            </div>
                        </div>

                        <div style={{ borderTop: '1px solid #eee', paddingTop: '1rem', marginTop: '0.5rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 600, fontSize: '0.9rem' }}>Email Address <span style={{ fontWeight: 'normal', color: '#888' }}>(Optional)</span></label>
                            <input name="email" type="email" className="input" placeholder="For order confirmation" />
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 600, fontSize: '0.9rem' }}>Message / Note <span style={{ fontWeight: 'normal', color: '#888' }}>(Optional)</span></label>
                            <textarea name="message" className="input" placeholder="Any special instructions..." rows={2} />
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary"
                            style={{ padding: '0.75rem', fontSize: '1rem', marginTop: '0.5rem' }}
                            disabled={loading}
                        >
                            {loading ? 'Submitting...' : 'Confirm Order'}
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}
