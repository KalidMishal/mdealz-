'use client';

import { useState } from 'react';
import { submitInquiry } from '../app/actions';

export default function ContactForm() {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setLoading(true);
        setError('');

        const formData = new FormData(event.currentTarget);
        const result = await submitInquiry(formData);

        setLoading(false);

        if (result.success) {
            setSuccess(true);
            event.currentTarget.reset();
        } else {
            setError(result.message || 'Something went wrong. Please try again.');
        }
    }

    return (
        <div className="card" style={{ padding: '2rem' }}>
            <h2 style={{ marginBottom: '1.5rem' }}>Send us a Message</h2>

            {success ? (
                <div style={{
                    background: '#d1fae5',
                    color: '#065f46',
                    padding: '1.5rem',
                    borderRadius: 'var(--radius)',
                    textAlign: 'center'
                }}>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Message Sent!</h3>
                    <p>Your message has been received. We will contact you soon via phone.</p>
                    <button
                        onClick={() => setSuccess(false)}
                        className="btn btn-secondary"
                        style={{ marginTop: '1rem', fontSize: '0.9rem' }}
                    >
                        Send Another Message
                    </button>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Full Name</label>
                        <input name="name" className="input" required placeholder="Your Name" />
                    </div>

                    <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Email Address</label>
                            <input name="email" type="email" className="input" required placeholder="email@example.com" />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Phone Number</label>
                            <input name="phone" type="tel" className="input" required placeholder="07x xxxxxxx" />
                        </div>
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Subject</label>
                        <input name="subject" className="input" required placeholder="Inquiry about..." />
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Message</label>
                        <textarea name="message" className="input" required placeholder="How can we help you?" rows={4} />
                    </div>

                    {error && <p style={{ color: 'red', fontSize: '0.9rem' }}>{error}</p>}

                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={loading}
                        style={{ padding: '1rem' }}
                    >
                        {loading ? 'Sending...' : 'Send Message'}
                    </button>
                </form>
            )}
        </div>
    );
}
