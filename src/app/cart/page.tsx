'use client';

import { useCart } from '@/context/CartContext';
import Link from 'next/link';
import { Trash2, Plus, Minus } from 'lucide-react';

import { useState } from 'react';
import CartOrderModal from '@/components/CartOrderModal';

export default function CartPage() {
    const { items, removeItem, updateQuantity, cartTotal, clearCart } = useCart();
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Generate WhatsApp Message for entire cart
    const waNumber = "94765429010";
    const orderItems = items.map((item, index) =>
        `${index + 1}. ${item.name} (${item.productNumber}) - Qty: ${item.quantity} - LKR ${(item.price * item.quantity).toLocaleString()}`
    ).join('\n');

    const totalMessage = `\nTotal Value: LKR ${cartTotal.toLocaleString()}`;

    const message = encodeURIComponent(`🛒 *New Bulk Order Request*
  
${orderItems}
${totalMessage}

Please confirm availability and delivery charges.`);

    const waLink = `https://wa.me/${waNumber}?text=${message}`;

    if (items.length === 0) {
        return (
            <div className="container section" style={{ textAlign: 'center', minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
                <h1 style={{ marginBottom: '1rem' }}>Your Cart is Empty</h1>
                <p style={{ color: '#888', marginBottom: '2rem' }}>Looks like you haven't added anything yet.</p>
                <Link href="/shop" className="btn btn-primary">Start Shopping</Link>
            </div>
        );
    }

    return (
        <div className="container section">
            <h1 style={{ marginBottom: '2rem' }}>Shopping Cart</h1>

            <div className="flex flex-col md:flex-row gap-8">
                {/* Cart Items List */}
                <div style={{ flex: 2 }}>
                    <div className="card" style={{ padding: '0' }}>
                        {items.map((item, index) => (
                            <div key={item.id} style={{
                                display: 'flex',
                                gap: '1rem',
                                padding: '1.5rem',
                                borderBottom: index !== items.length - 1 ? '1px solid var(--border)' : 'none',
                                alignItems: 'center'
                            }}>
                                <div style={{ width: '80px', height: '80px', background: '#f4f4f5', borderRadius: 'var(--radius)', overflow: 'hidden', flexShrink: 0 }}>
                                    {item.image ? (
                                        <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    ) : (
                                        <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ccc', fontSize: '0.8rem' }}>No Img</div>
                                    )}
                                </div>

                                <div style={{ flex: 1 }}>
                                    <h3 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>{item.name}</h3>
                                    <p style={{ fontSize: '0.875rem', color: '#888', marginBottom: '0.5rem' }}>{item.productNumber}</p>
                                    <p style={{ fontWeight: 600, color: 'var(--primary)' }}>LKR {item.price.toLocaleString()}</p>
                                </div>

                                {/* Quantity Controls */}
                                <div className="flex items-center gap-3">
                                    <button
                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                        style={{ width: '30px', height: '30px', borderRadius: '50%', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', background: 'white' }}
                                    >
                                        <Minus size={14} />
                                    </button>
                                    <span style={{ fontWeight: 600, minWidth: '20px', textAlign: 'center' }}>{item.quantity}</span>
                                    <button
                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                        style={{ width: '30px', height: '30px', borderRadius: '50%', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', background: 'white' }}
                                    >
                                        <Plus size={14} />
                                    </button>
                                </div>

                                {/* Delete */}
                                <button
                                    onClick={() => removeItem(item.id)}
                                    style={{ color: 'red', background: 'none', border: 'none', cursor: 'pointer', marginLeft: '1rem' }}
                                    title="Remove Item"
                                >
                                    <Trash2 size={20} />
                                </button>
                            </div>
                        ))}
                    </div>

                    <div style={{ marginTop: '1rem', textAlign: 'right' }}>
                        <button onClick={clearCart} style={{ color: 'red', background: 'none', border: 'none', textDecoration: 'underline', cursor: 'pointer' }}>
                            Clear Cart
                        </button>
                    </div>
                </div>

                {/* Order Summary */}
                <div style={{ flex: 1 }}>
                    <div className="card" style={{ padding: '2rem', position: 'sticky', top: '100px' }}>
                        <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>Order Summary</h2>

                        <div className="flex justify-between mb-4">
                            <span>Subtotal ({items.reduce((acc, i) => acc + i.quantity, 0)} items)</span>
                            <span style={{ fontWeight: 600 }}>LKR {cartTotal.toLocaleString()}</span>
                        </div>

                        <div className="flex justify-between mb-8" style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--primary)' }}>
                            <span>Total</span>
                            <span>LKR {cartTotal.toLocaleString()}</span>
                        </div>

                        <div className="flex flex-col gap-3">
                            <button
                                onClick={() => setIsModalOpen(true)}
                                className="btn btn-primary"
                                style={{ width: '100%', textAlign: 'center', fontSize: '1.1rem', padding: '0.8rem' }}
                            >
                                Checkout Now
                            </button>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#888', margin: '0.5rem 0' }}>
                                <hr style={{ flex: 1, borderColor: '#eee' }} />
                                <span style={{ fontSize: '0.8rem' }}>OR</span>
                                <hr style={{ flex: 1, borderColor: '#eee' }} />
                            </div>

                            <a
                                href={waLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-secondary"
                                style={{ width: '100%', textAlign: 'center' }}
                            >
                                Chat on WhatsApp
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Checkout Modal */}
            <CartOrderModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                items={items}
                total={cartTotal}
            />
        </div>
    );
}
