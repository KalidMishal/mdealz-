'use client';

import { useState } from 'react';
import { submitOrder } from '../app/actions';

interface OrderModalProps {
    product: { id: string; name: string; productNumber: string; price: number };
    isOpen: boolean;
    onClose: () => void;
}

export default function OrderModal({ product, isOpen, onClose }: OrderModalProps) {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [quantity, setQuantity] = useState(1);

    if (!isOpen) return null;

    const total = product.price * quantity;

    async function handleSubmit(formData: FormData) {
        setLoading(true);
        // Append product details
        formData.append('productId', product.id);
        formData.append('productName', product.name);
        formData.append('productNumber', product.productNumber);
        formData.append('quantity', quantity.toString());
        formData.append('price', product.price.toString());
        formData.append('total', total.toString());

        const result = await submitOrder(formData);
        setLoading(false);

        if (result.success) {
            setSuccess(true);
            setTimeout(() => {
                onClose();
                setSuccess(false); // Reset for next time
                setQuantity(1);
            }, 5000); // Increased time to read success message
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
                        <h2 style={{ fontSize: '1.25rem' }}>Order {product.name}</h2>
                        <span style={{ fontSize: '0.85rem', color: '#666' }}>#{product.productNumber}</span>
                    </div>
                    <button onClick={onClose} style={{ border: 'none', background: 'transparent', fontSize: '1.5rem', cursor: 'pointer' }}>&times;</button>
                </div>

                {/* Quantity for Single Order */}
                {!success && (
                    <>
                        <div style={{ marginBottom: '1rem', padding: '0.75rem', background: '#f9f9f9', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <span style={{ fontWeight: 600 }}>Quantity:</span>
                            <div className="flex items-center gap-3">
                                <button
                                    type="button"
                                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                                    style={{ width: '30px', height: '30px', borderRadius: '50%', border: '1px solid #ddd', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', background: 'white' }}
                                >
                                    -
                                </button>
                                <span style={{ fontWeight: 600, minWidth: '20px', textAlign: 'center' }}>{quantity}</span>
                                <button
                                    type="button"
                                    onClick={() => setQuantity(q => q + 1)}
                                    style={{ width: '30px', height: '30px', borderRadius: '50%', border: '1px solid #ddd', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', background: 'white' }}
                                >
                                    +
                                </button>
                            </div>
                        </div>
                        <div style={{ marginBottom: '1rem', padding: '0.75rem', background: '#e0f2fe', color: '#0369a1', borderRadius: '8px', fontWeight: 'bold', textAlign: 'center', fontSize: '1.1rem' }}>
                            Total: LKR {total.toLocaleString()}
                        </div>
                    </>
                )}

                {success ? (
                    <div style={{ textAlign: 'center', padding: '2rem', color: '#065f46', background: '#d1fae5', borderRadius: '8px' }}>
                        <h3 style={{ marginBottom: '0.5rem' }}>✅ Request Received!</h3>
                        <p>We have received your order details. We will contact you soon via phone to confirm.</p>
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

                        {/* Additional Fields */}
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
