import fs from 'fs';
import path from 'path';

// Define the Order interface (matching the one in mockData.ts but ensuring consistency)
export interface OrderItem {
    productId: string;
    name: string; // Including name for easier display without joining
    quantity: number;
    price: number;
}

export interface Order {
    id: string;
    customerName: string;
    email: string;
    phone: string;
    address: string;
    total: number;
    status: 'Pending' | 'Contacted' | 'Completed' | 'Cancelled';
    createdAt: string; // Storing as string for JSON serialization
    items: OrderItem[];
}

// Path to the JSON file acting as our database
const DATA_FILE_PATH = path.join(process.cwd(), 'src', 'data', 'orders.json');

// Ensure the directory exists
function ensureDirectoryExistence(filePath: string) {
    const dirname = path.dirname(filePath);
    if (fs.existsSync(dirname)) {
        return true;
    }
    ensureDirectoryExistence(dirname);
    fs.mkdirSync(dirname);
}

// Initialize the file with empty array if it doesn't exist
function initOrderFile() {
    if (!fs.existsSync(DATA_FILE_PATH)) {
        ensureDirectoryExistence(DATA_FILE_PATH);
        fs.writeFileSync(DATA_FILE_PATH, JSON.stringify([], null, 2));
    }
}

export async function getOrders(): Promise<Order[]> {
    initOrderFile();
    try {
        const data = fs.readFileSync(DATA_FILE_PATH, 'utf-8');
        return JSON.parse(data) as Order[];
    } catch (error) {
        console.error("Error reading orders file:", error);
        return [];
    }
}

export async function saveOrder(order: Order): Promise<boolean> {
    initOrderFile();
    try {
        const orders = await getOrders();
        orders.push(order);
        fs.writeFileSync(DATA_FILE_PATH, JSON.stringify(orders, null, 2));
        return true;
    } catch (error) {
        console.error("Error saving order:", error);
        return false;
    }
}

// Helper for Sales Reports
export async function getSalesReport(startDate?: Date, endDate?: Date) {
    const orders = await getOrders();

    // Filter by date range if provided
    const filteredOrders = orders.filter(order => {
        const orderDate = new Date(order.createdAt);
        if (startDate && orderDate < startDate) return false;
        if (endDate && orderDate > endDate) return false;
        return true;
    });

    // Aggregate Data
    const totalOrders = filteredOrders.length;
    const totalSales = filteredOrders.reduce((sum, order) => sum + order.total, 0);
    const totalProductsSold = filteredOrders.reduce((sum, order) =>
        sum + order.items.reduce((itemSum, item) => itemSum + item.quantity, 0), 0
    );

    return {
        totalOrders,
        totalSales,
        totalProductsSold,
        orders: filteredOrders
    };
}
