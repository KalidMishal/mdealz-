import { mockProducts, mockSubscribers } from '@/data/mockData';
import { getOrders } from '@/data/orders';
import Link from 'next/link';
import ProductTable from './ProductTable';

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
  const products = mockProducts.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

  // Calculate Stats
  const totalProducts = products.length;
  const outOfStock = products.filter(p => p.stock === 0).length;
  const lowStock = products.filter(p => p.stock > 0 && p.stock < 5).length;
  const orders = await getOrders();
  const totalOrders = orders.length;
  const newInquiries = orders.filter(o => o.status === 'Pending').length; // Treating Pending Orders as "New Inquiries" for now
  const subscribers = mockSubscribers.length;

  return (
    <div style={{ padding: '2rem', background: '#f4f4f5', minHeight: '100vh' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 style={{ marginBottom: '0.5rem' }}>Admin Dashboard</h1>
            <p style={{ color: '#666' }}>Overview of your store performance</p>
          </div>
          <div className="flex gap-2">
            <Link href="/admin/orders" className="btn btn-secondary">Orders</Link>
            <Link href="/admin/reports" className="btn btn-secondary" style={{ background: '#e0f2fe', color: '#0369a1', borderColor: '#bae6fd' }}>Reports</Link>
            <Link href="/admin/offers" className="btn btn-secondary">Offers</Link>

            <Link href="/admin/activity" className="btn btn-secondary">Activity</Link>
            <Link href="/admin/profile" className="btn btn-secondary">Profile</Link>
            <Link href="/" className="btn btn-secondary">View Site</Link>

          </div>
        </div>

        {/* Low Stock Alert */}
        {(lowStock > 0 || outOfStock > 0) && (
          <div style={{
            background: '#fff3cd',
            color: '#856404',
            padding: '1rem',
            borderRadius: 'var(--radius)',
            marginBottom: '2rem',
            border: '1px solid #ffeeba',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem'
          }}>
            <span style={{ fontSize: '1.5rem' }}>⚠️</span>
            <div>
              <strong>Attention Needed:</strong> You have {outOfStock} out-of-stock items and {lowStock} low-stock items.
            </div>
          </div>
        )}

        {/* Dashboard Overview Cards */}
        <div className="grid gap-4 mb-8" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
          <StatCard title="Total Products" value={totalProducts} color="var(--primary)" />
          <StatCard title="Out of Stock" value={outOfStock} color="#dc3545" />
          <StatCard title="Low Stock" value={lowStock} color="#ffc107" />
          <StatCard title="Total Orders" value={totalOrders} color="#28a745" />
          <StatCard title="New Inquiries" value={newInquiries} color="#17a2b8" />
          <StatCard title="Subscribers" value={subscribers} color="#6c757d" />
        </div>

        {/* Products Table */}
        <ProductTable products={products} />
      </div>
    </div>

  );
}

function StatCard({ title, value, color }: { title: string, value: number, color: string }) {
  return (
    <div className="card" style={{ padding: '1.5rem', borderLeft: `4px solid ${color}` }}>
      <h3 style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: '#888', marginBottom: '0.5rem' }}>{title}</h3>
      <p style={{ fontSize: '2rem', fontWeight: 'bold', color: color }}>{value}</p>
    </div>
  );
}
