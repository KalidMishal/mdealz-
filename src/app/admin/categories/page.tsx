import Link from 'next/link';
import { deleteCategory } from '../actions'; // This action likely needs checking too, but let's fix the page first.
import { mockProducts } from '@/data/mockData';

export const dynamic = 'force-dynamic';

export default async function CategoriesPage() {
    // Derive categories from mock products
    const uniqueCategories = Array.from(new Set(mockProducts.map(p => p.category).filter(Boolean)));

    const categories = uniqueCategories.map((cat, index) => ({
        id: `cat-${index}`,
        name: cat as string,
        _count: {
            products: mockProducts.filter(p => p.category === cat).length
        }
    }));

    return (
        <div style={{ padding: '2rem', background: '#f4f4f5', minHeight: '100vh' }}>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                <div className="flex justify-between items-center mb-8">
                    <Link href="/admin" className="btn btn-secondary">← Back to Dashboard</Link>
                    <h1 style={{ color: 'var(--primary)', margin: 0 }}>Categories</h1>
                    <Link href="/admin/categories/new" className="btn btn-primary">+ Add Category</Link>
                </div>

                <div className="card">
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ borderBottom: '2px solid var(--border)' }}>
                                <th style={{ padding: '1rem' }}>Name</th>
                                <th style={{ padding: '1rem' }}>Products</th>
                                <th style={{ padding: '1rem' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {categories.length === 0 && (
                                <tr>
                                    <td colSpan={3} style={{ padding: '2rem', textAlign: 'center', color: '#888' }}>
                                        No categories found.
                                    </td>
                                </tr>
                            )}
                            {categories.map(cat => (
                                <tr key={cat.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                    <td style={{ padding: '1rem', fontWeight: 600 }}>{cat.name}</td>
                                    <td style={{ padding: '1rem' }}>{cat._count.products} products</td>
                                    <td style={{ padding: '1rem' }}>
                                        <form action={deleteCategory.bind(null, cat.id)}>
                                            <button type="submit" style={{ color: 'red', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}>
                                                Delete
                                            </button>
                                        </form>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
