'use client';

import { Order } from '@/data/orders';
import { format } from 'date-fns';

export default function ReportOrdersTable({ orders }: { orders: Order[] }) {
    if (orders.length === 0) {
        return (
            <div className="card" style={{ padding: '2rem', textAlign: 'center', color: '#6b7280', background: 'white' }}>
                No orders found for this period.
            </div>
        );
    }

    return (
        <div className="card" style={{ background: 'white', overflow: 'hidden' }}>
            <div style={{ padding: '1.5rem', borderBottom: '1px solid #f3f4f6' }}>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: '#374151' }}>Orders in this Period</h3>
            </div>
            <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead style={{ background: '#f9fafb', color: '#4b5563' }}>
                        <tr>
                            <th style={{ padding: '1rem', fontSize: '0.875rem', fontWeight: 600 }}>Order ID</th>
                            <th style={{ padding: '1rem', fontSize: '0.875rem', fontWeight: 600 }}>Date</th>
                            <th style={{ padding: '1rem', fontSize: '0.875rem', fontWeight: 600 }}>Customer</th>
                            <th style={{ padding: '1rem', fontSize: '0.875rem', fontWeight: 600 }}>Items</th>
                            <th style={{ padding: '1rem', fontSize: '0.875rem', fontWeight: 600 }}>Total</th>
                            <th style={{ padding: '1rem', fontSize: '0.875rem', fontWeight: 600 }}>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map((order, index) => (
                            <tr key={order.id} style={{ borderBottom: '1px solid #f3f4f6', transition: 'background-color 0.2s' }}>
                                <td style={{ padding: '1rem', fontSize: '0.875rem', fontFamily: 'monospace', color: '#6b7280' }}>
                                    {order.id.slice(0, 8)}...
                                </td>
                                <td style={{ padding: '1rem', fontSize: '0.875rem', color: '#4b5563' }}>
                                    {format(new Date(order.createdAt), 'MMM dd, yyyy HH:mm')}
                                </td>
                                <td style={{ padding: '1rem', fontSize: '0.875rem' }}>
                                    <div style={{ fontWeight: 500, color: '#1f2937' }}>{order.customerName}</div>
                                    <div style={{ fontSize: '0.75rem', color: '#9ca3af' }}>{order.email}</div>
                                </td>
                                <td style={{ padding: '1rem', fontSize: '0.875rem', color: '#4b5563' }}>
                                    {order.items.map((item, idx) => (
                                        <div key={idx} style={{ marginBottom: '0.25rem' }}>
                                            {item.name} <span style={{ color: '#9ca3af' }}>x{item.quantity}</span>
                                        </div>
                                    ))}
                                </td>
                                <td style={{ padding: '1rem', fontSize: '0.875rem', fontWeight: 700, color: '#374151' }}>
                                    LKR {order.total.toLocaleString()}
                                </td>
                                <td style={{ padding: '1rem' }}>
                                    <span style={{
                                        padding: '0.25rem 0.75rem',
                                        borderRadius: '9999px',
                                        fontSize: '0.75rem',
                                        fontWeight: 600,
                                        background:
                                            order.status === 'Completed' ? '#d1fae5' :
                                                order.status === 'Pending' ? '#fef3c7' :
                                                    order.status === 'Cancelled' ? '#fee2e2' : '#dbeafe',
                                        color:
                                            order.status === 'Completed' ? '#065f46' :
                                                order.status === 'Pending' ? '#b45309' :
                                                    order.status === 'Cancelled' ? '#991b1b' : '#1e40af'
                                    }}>
                                        {order.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
