import Link from 'next/link';

export default function Footer() {
  return (
    <footer style={{ background: '#0e1b20', color: 'white', padding: '4rem 0 2rem' }}>
      <div className="container grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem' }}>

        {/* Brand */}
        <div>
          <h3 style={{ color: 'white', marginBottom: '1rem', fontSize: '1.5rem' }}>MDEALZ</h3>
          <p style={{ opacity: 0.8, lineHeight: 1.6 }}>
            Reliable mobile accessories for wholesale and retail. We import the best quality products ensuring customer satisfaction.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 style={{ color: 'white', marginBottom: '1rem' }}>Quick Links</h4>
          <div className="flex flex-col gap-2">
            <Link href="/shop" style={{ opacity: 0.8 }}>Shop Products</Link>
            <Link href="/about" style={{ opacity: 0.8 }}>About Us</Link>
            <Link href="/contact" style={{ opacity: 0.8 }}>Contact Support</Link>
            <Link href="/admin" style={{ opacity: 0.5, fontSize: '0.9rem' }}>Admin Panel</Link>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 style={{ color: 'white', marginBottom: '1rem' }}>Contact Us</h4>
          <p style={{ opacity: 0.8, marginBottom: '0.5rem' }}>📞 <a href="tel:0765429010" style={{ color: 'white', textDecoration: 'none' }}>076 542 9010</a> / <a href="tel:0725429010" style={{ color: 'white', textDecoration: 'none' }}>072 542 9010</a></p>
          <p style={{ opacity: 0.8, marginBottom: '0.5rem' }}>📧 <a href="mailto:mdealzlk@gmail.com" style={{ color: 'white', textDecoration: 'none' }}>mdealzlk@gmail.com</a></p>
          <p style={{ opacity: 0.8, marginBottom: '1rem' }}>📍 Moors Lane, Thihariya, Sri Lanka</p>

          <a href="https://whatsapp.com/channel/0029VbB0Qz9Fsn0fi2Skqz1x" target="_blank" style={{ color: '#25D366', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '0.9rem', fontWeight: 600 }}>
            Follow our WhatsApp Channel &rarr;
          </a>
        </div>

      </div>
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', marginTop: '3rem', paddingTop: '1.5rem', textAlign: 'center', opacity: 0.6 }}>
        &copy; {new Date().getFullYear()} Mdealz.lk. All rights reserved.
      </div>
    </footer>
  );
}
