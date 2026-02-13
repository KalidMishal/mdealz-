'use client';

import {
    LineChart,
    Line,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer
} from 'recharts';
import { format } from 'date-fns';

interface SalesData {
    date: string;
    sales: number;
    orders: number;
}

interface SalesChartsProps {
    data: SalesData[];
    view: 'daily' | 'weekly' | 'monthly';
}

export default function SalesCharts({ data, view }: SalesChartsProps) {
    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
            {/* Sales Trend (Line Chart) */}
            <div className="card" style={{ padding: '1.5rem', background: 'white' }}>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '1rem', color: '#374151' }}>Sales Trend</h3>
                <div style={{ height: '300px', width: '100%' }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                            <XAxis
                                dataKey="date"
                                tick={{ fontSize: 12, fill: '#666' }}
                                tickFormatter={(value) => {
                                    if (view === 'daily') return format(new Date(value), 'MMM dd');
                                    return value;
                                }}
                            />
                            <YAxis tick={{ fontSize: 12, fill: '#666' }} />
                            <Tooltip
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                labelFormatter={(label) => format(new Date(label), 'MMM dd, yyyy')}
                            />
                            <Legend />
                            <Line
                                type="monotone"
                                dataKey="sales"
                                name="Sales (LKR)"
                                stroke="#0ea5e9"
                                strokeWidth={2}
                                dot={{ r: 4, strokeWidth: 2 }}
                                activeDot={{ r: 6 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Orders Overview (Bar Chart) */}
            <div className="card" style={{ padding: '1.5rem', background: 'white' }}>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '1rem', color: '#374151' }}>Orders Overview</h3>
                <div style={{ height: '300px', width: '100%' }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                            <XAxis
                                dataKey="date"
                                tick={{ fontSize: 12, fill: '#666' }}
                                tickFormatter={(value) => {
                                    if (view === 'daily') return format(new Date(value), 'MMM dd');
                                    return value;
                                }}
                            />
                            <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#666' }} />
                            <Tooltip
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                labelFormatter={(label) => format(new Date(label), 'MMM dd, yyyy')}
                            />
                            <Legend />
                            <Bar
                                dataKey="orders"
                                name="Number of Orders"
                                fill="#8b5cf6"
                                radius={[4, 4, 0, 0]}
                                barSize={30}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}
