import Link from 'next/link';

export default function Hero() {
  return (
    <section style={{
      position: 'relative',
      height: '500px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center', // Keep this for centering content
      color: 'white',
      backgroundImage: 'url(/hero-bg.png)',
      backgroundSize: 'cover',
      backgroundPosition: 'center'
    }}>
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0, bottom: 0,
        background: 'rgba(0, 0, 0, 0.6)' // Dark overlay for text readability
      }}></div>
      <div className="container animate-fade-in" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <h1 style={{
          fontSize: 'clamp(2.5rem, 5vw, 4rem)',
          lineHeight: 1.1,
          marginBottom: '1.5rem',
          color: 'white'
        }}>
          <span style={{ display: 'block', fontSize: '1.5rem', marginBottom: '0.5rem', fontWeight: 500, color: 'var(--highlight)' }}>Welcome to Mdealz</span>
          Wholesale & Retail
        </h1>
        <p style={{
          fontSize: '1.25rem',
          color: 'rgba(255, 255, 255, 0.9)',
          maxWidth: '600px',
          margin: '0 auto 2rem'
        }}>
          Connect innovation with everyday convenience. The latest and most reliable products delivered to your doorstep.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/shop" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
            Shop Now
          </Link>
          <a href="https://wa.me/94765429010" target="_blank" className="btn btn-secondary" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
            Message on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
