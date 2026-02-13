import { getOrders } from '@/data/orders';
import SalesCharts from '@/components/admin/SalesCharts';
import SummaryCards from '@/components/admin/SummaryCards';
import ReportOrdersTable from '@/components/admin/ReportOrdersTable';
import Link from 'next/link';
import { startOfDay, endOfDay, startOfWeek, endOfWeek, startOfMonth, endOfMonth, subDays, format, isWithinInterval } from 'date-fns';

export const dynamic = 'force-dynamic';

interface PageProps {
    searchParams: {
        range?: string;
        from?: string;
        to?: string;
    };
}

export default async function AdminReportsPage({ searchParams }: PageProps) {
    const range = searchParams?.range || 'today';

    // Custom Date Range
    const fromDate = searchParams?.from ? new Date(searchParams.from) : undefined;
    const toDate = searchParams?.to ? new Date(searchParams.to) : undefined;

    const orders = await getOrders();
    const now = new Date();

    // Filter Orders based on Range
    let filteredOrders = orders;
    let view: 'daily' | 'weekly' | 'monthly' = 'daily';

    if (range === 'today') {
        const start = startOfDay(now);
        const end = endOfDay(now);
        filteredOrders = orders.filter(o => isWithinInterval(new Date(o.createdAt), { start, end }));
        view = 'daily';
    } else if (range === 'weekly') {
        const start = subDays(startOfDay(now), 7); // Last 7 Days
        const end = endOfDay(now);
        filteredOrders = orders.filter(o => isWithinInterval(new Date(o.createdAt), { start, end }));
        view = 'daily';
    } else if (range === 'monthly') {
        const start = startOfMonth(now);
        const end = endOfMonth(now);
        filteredOrders = orders.filter(o => isWithinInterval(new Date(o.createdAt), { start, end }));
        view = 'weekly';
    } else if (range === 'custom' && fromDate && toDate) {
        const start = startOfDay(fromDate);
        const end = endOfDay(toDate);
        filteredOrders = orders.filter(o => isWithinInterval(new Date(o.createdAt), { start, end }));
        view = 'daily';
    }

    // Aggregate Data for Charts
    const groupedData: Record<string, { sales: number; orders: number }> = {};

    filteredOrders.forEach(order => {
        const dateKey = format(new Date(order.createdAt), 'yyyy-MM-dd');
        if (!groupedData[dateKey]) {
            groupedData[dateKey] = { sales: 0, orders: 0 };
        }
        groupedData[dateKey].sales += order.total;
        groupedData[dateKey].orders += 1;
    });

    const chartData = Object.keys(groupedData).map(date => ({
        date,
        sales: groupedData[date].sales,
        orders: groupedData[date].orders
    })).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()).map(d => ({
        ...d,
        date: new Date(d.date).getTime()
    }));

    const finalChartData = chartData.map(d => ({
        ...d,
        date: format(new Date(d.date), 'yyyy-MM-dd')
    }));

    const totalSales = filteredOrders.reduce((sum, o) => sum + o.total, 0);
    const totalProductsSold = filteredOrders.reduce((sum, o) => sum + o.items.reduce((acc, i) => acc + i.quantity, 0), 0);

    // Styling Constants
    const linkStyle = {
        padding: '0.5rem 1rem',
        borderRadius: 'var(--radius)',
        fontSize: '0.875rem',
        fontWeight: 500,
        textDecoration: 'none',
        transition: 'all 0.2s',
        display: 'inline-block'
    };

    const activeLinkStyle = {
        ...linkStyle,
        backgroundColor: 'var(--primary)',
        color: 'white',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    };

    const inactiveLinkStyle = {
        ...linkStyle,
        backgroundColor: 'white',
        color: '#374151',
        border: '1px solid #e5e7eb'
    };

    return (
        <div style={{ minHeight: '100vh', background: '#f8fafc', padding: '2rem' }}>
            <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                    <div>
                        <h1 style={{ fontSize: '1.875rem', fontWeight: 700, color: '#111827', margin: 0 }}>Sales Reports</h1>
                        <p style={{ color: '#6b7280', marginTop: '0.25rem' }}>
                            Performance overview for {range === 'custom' ? 'Custom Range' : range.charAt(0).toUpperCase() + range.slice(1)}
                        </p>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <Link
                            href="/admin/reports?range=today"
                            style={range === 'today' ? activeLinkStyle : inactiveLinkStyle}
                        >
                            Today
                        </Link>
                        <Link
                            href="/admin/reports?range=weekly"
                            style={range === 'weekly' ? activeLinkStyle : inactiveLinkStyle}
                        >
                            Last 7 Days
                        </Link>
                        <Link
                            href="/admin/reports?range=monthly"
                            style={range === 'monthly' ? activeLinkStyle : inactiveLinkStyle}
                        >
                            This Month
                        </Link>
                        <Link
                            href="/admin"
                            style={{ ...inactiveLinkStyle, backgroundColor: '#e5e7eb', color: '#374151', borderColor: 'transparent' }}
                        >
                            Back to Dashboard
                        </Link>
                    </div>
                </div>

                {/* Date Range Picker */}
                <form style={{ marginBottom: '2rem', display: 'flex', alignItems: 'flex-end', gap: '1rem', background: 'white', padding: '1rem', borderRadius: 'var(--radius)', boxShadow: '0 1px 2px rgba(0,0,0,0.05)', border: '1px solid #e5e7eb', width: 'fit-content' }}>
                    <input type="hidden" name="range" value="custom" />
                    <div>
                        <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#6b7280', marginBottom: '0.25rem' }}>Start Date</label>
                        <input type="date" name="from" defaultValue={searchParams?.from} required className="input" style={{ width: 'auto', padding: '0.5rem', fontSize: '0.875rem' }} />
                    </div>
                    <div>
                        <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#6b7280', marginBottom: '0.25rem' }}>End Date</label>
                        <input type="date" name="to" defaultValue={searchParams?.to} required className="input" style={{ width: 'auto', padding: '0.5rem', fontSize: '0.875rem' }} />
                    </div>
                    <button type="submit" className="btn btn-primary" style={{ height: '38px', padding: '0 1rem', fontSize: '0.875rem' }}>
                        Apply Custom Range
                    </button>
                </form>

                <SummaryCards totalSales={totalSales} totalOrders={filteredOrders.length} productsSold={totalProductsSold} />

                {/* Charts Section */}
                {filteredOrders.length > 0 ? (
                    <SalesCharts data={finalChartData} view={view} />
                ) : (
                    <div className="card" style={{ padding: '3rem', textAlign: 'center', color: '#9ca3af', background: 'white', marginBottom: '2rem' }}>
                        No sales data available for charts in this period.
                    </div>
                )}

                <ReportOrdersTable orders={filteredOrders} />
            </div>
        </div>
    );
}
