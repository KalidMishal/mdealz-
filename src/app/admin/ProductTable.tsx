'use client';

import { Product } from '@/data/mockData';
import Link from 'next/link';
import { useState } from 'react';
import { deleteProduct } from './actions'; // We'll need to make sure this is importable or passed as prop

export default function ProductTable({ products }: { products: Product[] }) {
    const [selected, setSelected] = useState<string[]>([]);
    const [search, setSearch] = useState('');

    const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.productNumber.toLowerCase().includes(search.toLowerCase())
    );

    const toggleSelect = (id: string) => {
        setSelected(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
    };

    const toggleAll = () => {
        if (selected.length === filteredProducts.length) setSelected([]);
        else setSelected(filteredProducts.map(p => p.id));
    };

    const handleExport = () => {
        const headers = ['ID', 'Name', 'SKU', 'Price', 'Stock', 'Category', 'Status'];
        const csvContent = [
            headers.join(','),
            ...filteredProducts.map(p => [
                p.id,
                `"${p.name}"`,
                p.productNumber,
                p.price,
                p.stock,
                p.categoryId,
                p.stock === 0 ? 'Out of Stock' : 'In Stock'
            ].join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `products_${new Date().toISOString().split('T')[0]}.csv`;
        a.click();
    };

    const handleBulkDelete = () => {
        if (confirm(`Are you sure you want to delete ${selected.length} products? (Mock Action)`)) {
            console.log('Mock: Deleting', selected);
            // In a real app we'd call a server action here for each ID or a bulk action
            // For now, just clear selection
            setSelected([]);
            alert("Bulk delete simulated. Check console.");
        }
    };

    return (
        <div className="card" style={{ padding: '2rem' }}>
            <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
                <h2>Product Management</h2>
                <div className="flex gap-2">
                    <input
                        placeholder="Search products..."
                        className="input"
                        style={{ padding: '0.5rem', width: '200px' }}
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                    <button onClick={handleExport} className="btn btn-secondary">Export CSV</button>
                    {selected.length > 0 && (
                        <button onClick={handleBulkDelete} className="btn btn-danger" style={{ background: '#dc3545', color: 'white' }}>
                            Delete Selected ({selected.length})
                        </button>
                    )}
                    <Link href="/admin/categories" className="btn btn-secondary">Categories</Link>
                    <Link href="/admin/products/new" className="btn btn-primary">+ Add Product</Link>
                </div>
            </div>

            <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ borderBottom: '2px solid var(--border)' }}>
                            <th style={{ padding: '1rem' }}>
                                <input type="checkbox" onChange={toggleAll} checked={selected.length === filteredProducts.length && filteredProducts.length > 0} />
                            </th>
                            <th style={{ padding: '1rem' }}>Image</th>
                            <th style={{ padding: '1rem' }}>Name</th>
                            <th style={{ padding: '1rem' }}>Stock</th>
                            <th style={{ padding: '1rem' }}>Status</th>
                            <th style={{ padding: '1rem' }}>Price</th>
                            <th style={{ padding: '1rem' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredProducts.map(p => (
                            <tr key={p.id} style={{ borderBottom: '1px solid var(--border)', background: selected.includes(p.id) ? '#f0f9ff' : 'transparent' }}>
                                <td style={{ padding: '1rem' }}>
                                    <input type="checkbox" checked={selected.includes(p.id)} onChange={() => toggleSelect(p.id)} />
                                </td>
                                <td style={{ padding: '1rem' }}>
                                    {p.image ? (
                                        <img src={p.image} alt={p.name} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px' }} />
                                    ) : (
                                        <div style={{ width: '50px', height: '50px', background: '#eee' }} />
                                    )}
                                </td>
                                <td style={{ padding: '1rem' }}>
                                    <div style={{ fontWeight: 'bold' }}>{p.name}</div>
                                    <div style={{ fontSize: '0.8rem', color: '#888' }}>{p.productNumber}</div>
                                </td>
                                <td style={{ padding: '1rem' }}>
                                    {p.stock === 0 ? (
                                        <span className="badge badge-danger">Out of Stock</span>
                                    ) : p.stock < 5 ? (
                                        <span style={{ color: '#856404', fontWeight: 'bold' }}>{p.stock} (Low)</span>
                                    ) : (
                                        <span>{p.stock}</span>
                                    )}
                                </td>
                                <td style={{ padding: '1rem' }}>
                                    {p.isVisible ? (
                                        <span className="badge badge-success">Visible</span>
                                    ) : (
                                        <span className="badge badge-secondary">Hidden</span>
                                    )}
                                </td>
                                <td style={{ padding: '1rem' }}>LKR {Number(p.price).toLocaleString()}</td>
                                <td style={{ padding: '1rem' }}>
                                    <Link href={`/admin/products/${p.id}/edit`} style={{ color: 'var(--primary)', marginRight: '1rem' }}>Edit</Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
