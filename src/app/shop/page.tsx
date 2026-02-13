import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import ShopFilters from './ShopFilters';
import { getProducts } from '../actions';
import { mockCategories } from '@/data/mockData';

export default async function ShopPage({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
    const resolvedParams = await searchParams;

    const q = typeof resolvedParams.q === 'string' ? resolvedParams.q : undefined;
    const min = typeof resolvedParams.min === 'string' ? parseFloat(resolvedParams.min) : undefined;
    const max = typeof resolvedParams.max === 'string' ? parseFloat(resolvedParams.max) : undefined;
    const cat = typeof resolvedParams.cat === 'string' ? resolvedParams.cat : undefined;

    const products = await getProducts(q, min, max, cat);

    // Fetch categories for filter (Mock Data)
    const categoryNames = ['All', ...mockCategories.map(c => c.name)];

    return (
        <main>
            <Header />
            <div className="container section">
                <h1 style={{ marginBottom: '2rem' }}>All Products</h1>

                {/* Filters */}
                <ShopFilters categories={categoryNames} />

                {/* Results */}
                <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
                    {products.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>

                {products.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '4rem', color: '#888' }}>
                        <p style={{ fontSize: '1.2rem' }}>No products found matching your criteria.</p>
                        <a href="/shop" className="btn btn-secondary" style={{ marginTop: '1rem' }}>Clear Filters</a>
                    </div>
                )}
            </div>
            <Footer />
        </main>
    );
}
