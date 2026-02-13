'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header style={{ borderBottom: '1px solid var(--border)', position: 'sticky', top: 0, background: 'white', zIndex: 100 }}>
      {/* Top Bar for Hotline */}
      <div style={{ background: 'var(--primary)', color: 'white', fontSize: '0.875rem', padding: '0.5rem 0' }}>
        <div className="container flex justify-between items-center">
          <span>Hotline: <a href="tel:0765429010" style={{ color: 'inherit', textDecoration: 'none' }}>076 542 9010</a> / <a href="tel:0725429010" style={{ color: 'inherit', textDecoration: 'none' }}>072 542 9010</a></span>
          <span>Wholesale & Retail</span>
        </div>
      </div>

      <nav className="container" style={{ padding: '1rem' }}>
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
            <div style={{ position: 'relative', width: '40px', height: '40px' }}>
              <img src="/logo.png" alt="Mdealz Logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </div>
            <span style={{ fontSize: '1.5rem', fontWeight: 900, color: 'var(--primary)', letterSpacing: '-0.5px' }}>
              MDEALZ
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden-mobile flex items-center gap-4" style={{ display: 'none' }}>
            <DesktopLinks />
          </div>

          {/* Desktop visible style hack since I am using vanilla CSS and no media queries in JS yet */}
          <style jsx>{`
            @media (min-width: 768px) {
              .hidden-mobile { display: flex !important; }
              .mobile-toggle { display: none !important; }
            }
          `}</style>

          {/* Mobile Menu Toggle */}
          <button
            className="mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav Dropdown */}
        {mobileMenuOpen && (
          <div style={{
            padding: '1rem 0',
            marginTop: '1rem',
            borderTop: '1px solid var(--border)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem'
          }}>
            <DesktopLinks mobile onClick={() => setMobileMenuOpen(false)} />
          </div>
        )}
      </nav>
    </header>
  );
}

function DesktopLinks({ mobile, onClick }: { mobile?: boolean, onClick?: () => void }) {
  const linkStyle = {
    color: 'var(--secondary)',
    fontWeight: 500,
    fontSize: mobile ? '1.1rem' : '1rem',
    opacity: 0.9
  };

  return (
    <>
      <Link href="/" style={linkStyle} onClick={onClick}>Home</Link>
      <Link href="/shop" style={linkStyle} onClick={onClick}>Shop</Link>
      <Link href="/about" style={linkStyle} onClick={onClick}>About Us</Link>
      <Link href="/contact" style={linkStyle} onClick={onClick}>Contact</Link>
      <Link href="/newsletter" style={linkStyle} onClick={onClick}>Newsletter</Link>
      <CartLink onClick={onClick} />
    </>
  );
}

function CartLink({ onClick }: { onClick?: () => void }) {
  const { cartCount } = useCart();

  return (
    <Link href="/cart" className="btn btn-primary" style={{ padding: '0.5rem 1rem', display: 'flex', gap: '0.5rem', position: 'relative' }} onClick={onClick}>
      <ShoppingBag size={18} />
      <span>Cart</span>
      {cartCount > 0 && (
        <span style={{
          position: 'absolute',
          top: '-8px',
          right: '-8px',
          background: 'red',
          color: 'white',
          fontSize: '0.7rem',
          borderRadius: '50%',
          width: '18px',
          height: '18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 'bold'
        }}>
          {cartCount}
        </span>
      )}
    </Link>
  );
}
