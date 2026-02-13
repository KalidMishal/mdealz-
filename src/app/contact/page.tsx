import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';

export default function ContactPage() {
  return (
    <main>
      <Header />
      <div className="container section">
        <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>Contact Us</h1>

        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>

          {/* Info */}
          <div>
            <div className="card" style={{ padding: '2rem', marginBottom: '2rem' }}>
              <h2 style={{ marginBottom: '1.5rem' }}>Get in Touch</h2>

              <div style={{ marginBottom: '1.5rem' }}>
                <h3>Hotline</h3>
                <p style={{ fontSize: '1.2rem', color: 'var(--primary)', fontWeight: 'bold' }}>
                  <a href="tel:0765429010" style={{ color: 'inherit', textDecoration: 'none' }}>076 542 9010</a> / <a href="tel:0725429010" style={{ color: 'inherit', textDecoration: 'none' }}>072 542 9010</a>
                </p>
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <h3>Email</h3>
                <p><a href="mailto:mdealzlk@gmail.com" style={{ color: 'inherit', textDecoration: 'none' }}>mdealzlk@gmail.com</a></p>
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <h3>Address</h3>
                <p>Moors Lane Thihariya, Sri Lanka</p>
              </div>
            </div>

            {/* Embed Map */}
            <div className="card" style={{ height: '300px', overflow: 'hidden' }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3959.07360512234!2d80.0764861!3d7.117468999999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zN8KwMDcnMDIuOSJOIDgwwrAwNCczNS40IkU!5e0!3m2!1sen!2slk!4v1770304979135!5m2!1sen!2slk"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
              ></iframe>
            </div>
          </div>

          {/* Form */}
          <div>
            <ContactForm />
          </div>

        </div>
      </div>
      <Footer />
    </main>
  );
}
