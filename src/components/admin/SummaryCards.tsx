'use client';

interface SummaryCardsProps {
    totalSales: number;
    totalOrders: number;
    productsSold: number;
}

export default function SummaryCards({ totalSales, totalOrders, productsSold }: SummaryCardsProps) {
    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
            <Card
                title="Total Sales"
                value={`LKR ${totalSales.toLocaleString()}`}
                icon="💰"
                color="#059669" // text-emerald-600
                bgColor="#ecfdf5" // bg-emerald-50
            />
            <Card
                title="Total Orders"
                value={totalOrders.toString()}
                icon="📦"
                color="#2563eb" // text-blue-600
                bgColor="#eff6ff" // bg-blue-50
            />
            <Card
                title="Products Sold"
                value={productsSold.toString()}
                icon="🛍️"
                color="#9333ea" // text-purple-600
                bgColor="#faf5ff" // bg-purple-50
            />
        </div>
    );
}

function Card({ title, value, icon, color, bgColor }: { title: string, value: string, icon: string, color: string, bgColor: string }) {
    return (
        <div className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem', background: 'white' }}>
            <div style={{
                padding: '1rem',
                borderRadius: '50%',
                background: bgColor,
                fontSize: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '60px',
                height: '60px'
            }}>
                {icon}
            </div>
            <div>
                <p style={{ fontSize: '0.875rem', fontWeight: 500, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{title}</p>
                <p style={{ fontSize: '1.5rem', fontWeight: 700, color: color, marginTop: '0.25rem' }}>{value}</p>
            </div>
        </div>
    );
}
