import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { MapPin, Phone } from 'lucide-react';

export default function AboutPage() {
    return (
        <main>
            <Header />
            <div className="container section" style={{ maxWidth: '1000px' }}>
                <h1 style={{ textAlign: 'center', marginBottom: '3rem', color: '#0e4e5e' }}>About MDealz.lk</h1>

                {/* Main Intro */}
                <div className="card" style={{ padding: '2.5rem', marginBottom: '2rem', border: '1px solid #e2e8f0' }}>
                    <p style={{ marginBottom: '1rem', color: '#555', lineHeight: 1.8 }}>
                        At <strong style={{ color: 'var(--primary)' }}>Mdealz.lk</strong>, we specialize in providing high-quality mobile accessories through both wholesale and retail, backed by a trusted import system that ensures the latest and most reliable products reach our customers. With a strong commitment to quality, affordability, and customer satisfaction, we bring you a wide range of accessories designed to enhance your mobile experience. Whether you are a retailer looking for bulk supplies or an individual seeking the perfect accessory, we strive to deliver excellence with every product. Our mission is to connect innovation with everyday convenience, making us your dependable partner in the mobile accessories market.
                    </p>
                </div>

                {/* Why Choose Us */}
                <div className="card" style={{ padding: '2.5rem', marginBottom: '2rem', background: '#e0f2f1', border: 'none' }}>
                    <h2 style={{ marginBottom: '1rem', color: 'var(--primary-dark)' }}>Why Choose Mdealz.lk?</h2>
                    <p style={{ color: '#555', lineHeight: 1.8 }}>
                        We are more than just a mobile accessories supplier — we are your one-stop solution for trendy, durable, and premium-quality products at competitive prices. By partnering directly with trusted international manufacturers, we ensure our customers always receive the latest designs and top-performing products. With our dedicated customer service and reliable delivery, we aim to make your shopping experience smooth, fast, and hassle-free.
                    </p>
                </div>

                {/* Get in Touch */}
                <div className="card" style={{ padding: '2.5rem', marginBottom: '2rem' }}>
                    <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Get in Touch</h2>
                    <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
                        <div style={{ padding: '1.5rem', border: '1px solid #e2e8f0', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <div style={{ color: 'var(--primary)', background: '#e0f2f1', padding: '10px', borderRadius: '50%' }}>
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h3 style={{ fontSize: '1rem', marginBottom: '0.2rem' }}>Location</h3>
                                <p style={{ color: '#666' }}>Moors Lane, Thihariya</p>
                            </div>
                        </div>

                        <div style={{ padding: '1.5rem', border: '1px solid #e2e8f0', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <div style={{ color: 'var(--primary)', background: '#e0f2f1', padding: '10px', borderRadius: '50%' }}>
                                <Phone size={24} />
                            </div>
                            <div>
                                <h3 style={{ fontSize: '1rem', marginBottom: '0.2rem' }}>Contact Us</h3>
                                <p style={{ color: '#666' }}>
                                    <a href="tel:0765429010" style={{ color: 'inherit', textDecoration: 'none' }}>076 542 9010</a> / <a href="tel:0725429010" style={{ color: 'inherit', textDecoration: 'none' }}>072 542 9010</a>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mission & Vision */}
                <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                    <div className="card" style={{ padding: '2rem', background: '#e0f2f1', border: 'none' }}>
                        <h2 style={{ fontSize: '1.5rem', color: 'var(--primary)', marginBottom: '1rem' }}>Our Mission</h2>
                        <p style={{ color: '#555', lineHeight: 1.6 }}>
                            To provide customers with affordable, high-quality, and innovative mobile accessories while ensuring unmatched service and reliability.
                        </p>
                    </div>

                    <div className="card" style={{ padding: '2rem', border: '1px solid #e2e8f0' }}>
                        <h2 style={{ fontSize: '1.5rem', color: 'var(--primary)', marginBottom: '1rem' }}>Our Vision</h2>
                        <p style={{ color: '#555', lineHeight: 1.6 }}>
                            To become Sri Lanka's leading mobile accessories brand, recognized for quality, trust, and a customer-first approach.
                        </p>
                    </div>
                </div>

            </div>
            <Footer />
        </main>
    );
}
