'use client';

import { updateOrderStatus } from '../actions';
import { Order } from '@/data/mockData';
import { useState } from 'react';

export default function OrderStatusSelect({ orderId, currentStatus }: { orderId: string, currentStatus: Order['status'] }) {
    const [status, setStatus] = useState(currentStatus);
    const [loading, setLoading] = useState(false);

    const handleChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newStatus = e.target.value as Order['status'];
        setStatus(newStatus);
        setLoading(true);
        await updateOrderStatus(orderId, newStatus);
        setLoading(false);
    };

    const getColor = (s: string) => {
        if (s === 'Pending') return '#ffc107';
        if (s === 'Contacted') return '#17a2b8';
        if (s === 'Completed') return '#28a745';
        if (s === 'Cancelled') return '#dc3545';
        return '#6c757d';
    }

    return (
        <div style={{ position: 'relative', display: 'inline-block' }}>
            <select
                value={status}
                onChange={handleChange}
                disabled={loading}
                style={{
                    padding: '0.25rem 0.5rem',
                    borderRadius: '4px',
                    border: `1px solid ${getColor(status)}`,
                    color: getColor(status),
                    fontWeight: 'bold',
                    background: 'white',
                    cursor: 'pointer'
                }}
            >
                <option value="Pending">Pending</option>
                <option value="Contacted">Contacted</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
            </select>
            {loading && <span style={{ marginLeft: '0.5rem', fontSize: '0.8rem', color: '#888' }}>...</span>}
        </div>
    );
}
