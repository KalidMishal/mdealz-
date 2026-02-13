import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import ProductCard from '@/components/ProductCard';
import { getProducts, getOffers } from './actions';

// Force dynamic rendering so we always get fresh stock status
export const dynamic = 'force-dynamic';

export default async function Home() {
  const products = await getProducts();
  const offers = await getOffers();

  return (
    <main>
      <Header />
      <Hero />

      {/* Offers Section */}
      {offers.length > 0 && (
        <section className="section container">
          <h2 style={{ marginBottom: '2rem', textAlign: 'center' }}>Featured Offers</h2>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {offers.map(offer => (
              <div key={offer.id} style={{ borderRadius: 'var(--radius)', overflow: 'hidden', boxShadow: 'var(--shadow-md)' }}>
                {offer.image && <img src={offer.image} alt={offer.title} style={{ width: '100%', height: 'auto' }} />}
                <div style={{ padding: '1.5rem', background: 'white' }}>
                  <h3>{offer.title}</h3>
                  <p>{offer.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Latest Products */}
      <section className="section" style={{ background: 'var(--muted)' }}>
        <div className="container">
          <div className="flex justify-between items-center mb-8">
            <h2>Latest Arrivals</h2>
            <a href="/shop" style={{ color: 'var(--primary)', textDecoration: 'underline' }}>View All</a>
          </div>

          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
            {products.slice(0, 8).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {products.length === 0 && (
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <p>No products found. Please check back later!</p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="section container" style={{ maxWidth: '600px', textAlign: 'center' }}>
        <h2>Subscribe for Offers & Updates</h2>
        <p style={{ margin: '1rem 0 2rem' }}>Get the latest wholesale prices and new arrivals directly to your inbox.</p>
        <form className="flex gap-2" action="/api/newsletter" method="POST">
          <input type="email" name="email" placeholder="Your Email Address" className="input" required />
          <button type="submit" className="btn btn-primary">Subscribe</button>
        </form>
      </section>

      <Footer />
    </main>
  );
}
