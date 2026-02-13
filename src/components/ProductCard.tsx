'use client';

import { useState } from 'react';
import OrderModal from './OrderModal';

interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  image: string | null;
  productNumber: string;
  // including other fields from action type if needed, but these are core for display
}

import { useCart } from '@/context/CartContext';

export default function ProductCard({ product }: { product: Product }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { addItem } = useCart();
  const [showToast, setShowToast] = useState(false);

  const isOutOfStock = product.stock <= 0;

  const handleAddToCart = () => {
    addItem(product);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  // WhatsApp Message Generation
  const waNumber = "94765429010"; // Country code 94 for SL
  const message = encodeURIComponent(`📌 Hello Mdealz Team,
I want to enquire about:
• Product Name: ${product.name}
• Product Number: ${product.productNumber}
`);

  const waLink = `https://wa.me/${waNumber}?text=${message}`;

  return (
    <>
      <div className="card flex flex-col h-full" style={{ position: 'relative' }}>
        {showToast && (
          <div style={{
            position: 'absolute',
            top: '10px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'rgba(0,0,0,0.8)',
            color: 'white',
            padding: '0.5rem 1rem',
            borderRadius: '20px',
            fontSize: '0.8rem',
            zIndex: 10,
            pointerEvents: 'none',
            whiteSpace: 'nowrap'
          }}>
            Added to Cart!
          </div>
        )}

        <div style={{ height: '250px', overflow: 'hidden', position: 'relative', background: '#f9f9f9' }}>
          {/* ... existing image logic ... */}
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          ) : (
            <div className="flex items-center justify-center h-full text-gray-400">No Image</div>
          )}

          {isOutOfStock && (
            <div style={{
              position: 'absolute',
              top: 0, left: 0, right: 0, bottom: 0,
              background: 'rgba(255,255,255,0.7)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <span className="badge badge-danger" style={{ fontSize: '1.2rem', padding: '0.5rem 1rem' }}>
                SOLD OUT
              </span>
            </div>
          )}
        </div>

        <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
          <div className="flex justify-between items-start mb-2">
            <span style={{ fontSize: '0.8rem', color: '#888' }}>#{product.productNumber}</span>
            {isOutOfStock ? (
              <span className="badge badge-danger">Out of Stock</span>
            ) : (
              <span className="badge badge-success">In Stock</span>
            )}
          </div>

          <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', flex: 1 }}>{product.name}</h3>

          <p style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '1.5rem' }}>
            LKR {product.price.toLocaleString()}
          </p>

          <div className="flex gap-2 flex-col">
            {isOutOfStock ? (
              <button className="btn btn-disabled" disabled>Sold Out</button>
            ) : (
              <>
                <div className="flex gap-2">
                  <button
                    onClick={handleAddToCart}
                    className="btn btn-secondary"
                    style={{ flex: 1 }}
                  >
                    Add to Cart
                  </button>
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="btn btn-primary"
                    style={{ flex: 1 }}
                  >
                    Buy Now
                  </button>
                </div>

                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                  style={{ textAlign: 'center', fontSize: '0.9rem' }}
                >
                  Chat on WhatsApp
                </a>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Modal */}
      <OrderModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        product={product}
      />
    </>
  );
}
