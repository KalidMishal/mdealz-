import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function NewsletterPage() {
    return (
        <main>
            <Header />
            <div className="container section" style={{ maxWidth: '800px', textAlign: 'center' }}>
                <div className="card" style={{ padding: '3rem', marginTop: '2rem' }}>
                    <h1 style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>Subscribe to Our Newsletter</h1>
                    <p style={{ fontSize: '1.1rem', marginBottom: '2rem', lineHeight: 1.6, color: '#555' }}>
                        Stay updated with the latest mobile accessories, exclusive discounts, and tech news from Mdealz.lk.
                        Join our community and never miss a deal!
                    </p>

                    <form action="/api/newsletter" method="POST" style={{ maxWidth: '500px', margin: '0 auto' }}>
                        <div style={{ display: 'flex', gap: '1rem', flexDirection: 'column' }}>
                            <input
                                type="email"
                                name="email"
                                placeholder="Enter your email address"
                                required
                                className="input"
                                style={{ padding: '1rem', textAlign: 'center' }}
                            />
                            <button type="submit" className="btn btn-primary" style={{ padding: '1rem', fontSize: '1.1rem' }}>
                                Subscribe Now
                            </button>
                        </div>
                        <p style={{ fontSize: '0.8rem', color: '#888', marginTop: '1rem' }}>
                            We respect your privacy. No spam, ever.
                        </p>
                    </form>

                    <div style={{ marginTop: '2rem', borderTop: '1px solid #eee', paddingTop: '2rem' }}>
                        <p style={{ marginBottom: '1rem', color: '#555' }}>Prefer WhatsApp?</p>
                        <a
                            href="https://whatsapp.com/channel/0029VbB0Qz9Fsn0fi2Skqz1x"
                            target="_blank"
                            className="btn"
                            style={{
                                background: '#25D366',
                                color: 'white',
                                padding: '0.8rem 1.5rem',
                                textDecoration: 'none',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '8px',
                                borderRadius: '50px',
                                fontWeight: 600
                            }}
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.592 2.654-.694c1.003.546 1.915.818 2.806.819h.001c3.181 0 5.767-2.586 5.768-5.766.001-3.18-2.585-5.766-5.769-5.766zm0 10.05c-1.049 0-1.921-.304-2.739-.817l-.196-.118-2.035.534.544-1.983-.129-.205c-.563-.895-.87-1.688-.869-2.695.001-2.428 1.977-4.404 4.405-4.404 2.427 0 4.404 1.976 4.404 4.404 0 2.428-1.977 4.404-4.404 4.404z" /></svg>
                            Follow Mdealz.lk on WhatsApp
                        </a>
                    </div>
                </div>

                <div style={{ marginTop: '4rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
                    <div className="card" style={{ padding: '1.5rem' }}>
                        <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🚀</div>
                        <h3>New Arrivals</h3>
                        <p style={{ color: '#666', fontSize: '0.9rem' }}>Be the first to know about our latest gadgets and accessories.</p>
                    </div>
                    <div className="card" style={{ padding: '1.5rem' }}>
                        <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🔥</div>
                        <h3>Exclusive Deals</h3>
                        <p style={{ color: '#666', fontSize: '0.9rem' }}>Get subscribers-only discounts and flash sale alerts.</p>
                    </div>
                    <div className="card" style={{ padding: '1.5rem' }}>
                        <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>💡</div>
                        <h3>Tech Tips</h3>
                        <p style={{ color: '#666', fontSize: '0.9rem' }}>Receive useful tips and guides for your mobile devices.</p>
                    </div>
                </div>
            </div>
            <Footer />
        </main>
    );
}
