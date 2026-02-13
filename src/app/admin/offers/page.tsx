import { mockOffers } from '@/data/mockData';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function OffersPage() {
    const offers = mockOffers;

    return (
        <div style={{ padding: '2rem', background: '#f4f4f5', minHeight: '100vh' }}>
            <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
                <div className="flex justify-between items-center mb-8">
                    <h1>Offer Management</h1>
                    <div className="flex gap-2">
                        <Link href="/admin/offers/new" className="btn btn-primary">+ Add Offer</Link>
                        <Link href="/admin" className="btn btn-secondary">Back to Dashboard</Link>
                    </div>
                </div>

                <div className="card">
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ borderBottom: '2px solid var(--border)' }}>
                                <th style={{ padding: '1rem' }}>Title</th>
                                <th style={{ padding: '1rem' }}>Valid From</th>
                                <th style={{ padding: '1rem' }}>Valid Until</th>
                                <th style={{ padding: '1rem' }}>Status</th>
                                <th style={{ padding: '1rem' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {offers.map(offer => (
                                <tr key={offer.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                    <td style={{ padding: '1rem', fontWeight: 'bold' }}>{offer.title}</td>
                                    <td style={{ padding: '1rem' }}>{offer.validFrom ? offer.validFrom.toLocaleDateString() : '-'}</td>
                                    <td style={{ padding: '1rem' }}>{offer.validUntil ? offer.validUntil.toLocaleDateString() : '-'}</td>
                                    <td style={{ padding: '1rem' }}>
                                        {offer.isActive ? (
                                            <span className="badge badge-success">Active</span>
                                        ) : (
                                            <span className="badge badge-secondary">Inactive</span>
                                        )}
                                    </td>
                                    <td style={{ padding: '1rem' }}>
                                        <Link href={`/admin/offers/${offer.id}/edit`} style={{ color: 'var(--primary)', marginRight: '1rem' }}>Edit</Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {offers.length === 0 && <p className="p-4 text-center text-gray-500">No offers found.</p>}
                </div>
            </div>
        </div>
    );
}
