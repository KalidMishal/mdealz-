'use client';

import { mockOrders } from '@/data/mockData';
import { useState } from 'react';
import OrderStatusSelect from './OrderStatusSelect';

export default function OrderManagement() {
    const [filter, setFilter] = useState('All');

    const filteredOrders = filter === 'All'
        ? mockOrders
        : mockOrders.filter(o => o.status === filter);

    return (
        <main style={{ padding: '2rem', background: '#f4f4f5', minHeight: '100vh' }}>
            <div className="container" style={{ maxWidth: '1000px', margin: '0 auto' }}>
                <div className="flex justify-between items-center mb-6">
                    <h1>Order Management</h1>
                    <a href="/admin" className="btn btn-secondary">Back to Dashboard</a>
                </div>

                {/* Filters */}
                <div className="card flex gap-2 p-4 mb-6" style={{ padding: '1rem' }}>
                    {['All', 'Pending', 'Contacted', 'Completed', 'Cancelled'].map(status => (
                        <button
                            key={status}
                            onClick={() => setFilter(status)}
                            className={`btn ${filter === status ? 'btn-primary' : 'btn-secondary'}`}
                        >
                            {status}
                        </button>
                    ))}
                </div>

                {/* Orders List */}
                <div className="card">
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ borderBottom: '2px solid var(--border)' }}>
                                <th style={{ padding: '1rem' }}>Order ID</th>
                                <th style={{ padding: '1rem' }}>Customer</th>
                                <th style={{ padding: '1rem' }}>Total</th>
                                <th style={{ padding: '1rem' }}>Status</th>
                                <th style={{ padding: '1rem' }}>Date</th>
                                <th style={{ padding: '1rem' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredOrders.map(order => (
                                <tr key={order.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                    <td style={{ padding: '1rem', fontWeight: 'bold' }}>{order.id}</td>
                                    <td style={{ padding: '1rem' }}>
                                        <div>{order.customerName}</div>
                                        <div style={{ fontSize: '0.8rem', color: '#888' }}>{order.email}</div>
                                    </td>
                                    <td style={{ padding: '1rem' }}>LKR {order.total.toLocaleString()}</td>
                                    <td style={{ padding: '1rem' }}>
                                        <OrderStatusSelect orderId={order.id} currentStatus={order.status} />
                                    </td>
                                    <td style={{ padding: '1rem' }}>{order.createdAt.toLocaleDateString()}</td>
                                    <td style={{ padding: '1rem' }}>
                                        <button className="btn btn-secondary" style={{ fontSize: '0.8rem' }}>View</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {filteredOrders.length === 0 && (
                        <div style={{ padding: '2rem', textAlign: 'center', color: '#888' }}>
                            No orders found with status "{filter}".
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
}
