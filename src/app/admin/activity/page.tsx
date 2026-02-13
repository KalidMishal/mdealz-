import { mockActivityLogs } from '@/data/mockData';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function ActivityLogPage() {
    // Sort logs by timestamp desc
    const logs = [...mockActivityLogs].sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

    return (
        <div style={{ padding: '2rem', background: '#f4f4f5', minHeight: '100vh' }}>
            <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
                <div className="flex justify-between items-center mb-8">
                    <h1>Activity Log</h1>
                    <Link href="/admin" className="btn btn-secondary">Back to Dashboard</Link>
                </div>

                <div className="card">
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ borderBottom: '2px solid var(--border)' }}>
                                <th style={{ padding: '1rem' }}>Time</th>
                                <th style={{ padding: '1rem' }}>User</th>
                                <th style={{ padding: '1rem' }}>Action</th>
                                <th style={{ padding: '1rem' }}>Details</th>
                            </tr>
                        </thead>
                        <tbody>
                            {logs.map(log => (
                                <tr key={log.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                    <td style={{ padding: '1rem', color: '#666' }}>{log.timestamp.toLocaleString()}</td>
                                    <td style={{ padding: '1rem' }}>{log.user}</td>
                                    <td style={{ padding: '1rem', fontWeight: 'bold' }}>{log.action}</td>
                                    <td style={{ padding: '1rem' }}>{log.details}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {logs.length === 0 && <p className="p-4 text-center text-gray-500">No activity recorded.</p>}
                </div>
            </div>
        </div>
    );
}
