export interface Category {
  id: string;
  name: string;
  image: string | null;
  createdAt: Date;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  image: string | null;
  productNumber: string;
  category: string | null;
  categoryId?: string;
  isFeatured: boolean;
  isVisible: boolean; // New field for visibility control
  createdAt: Date;
  updatedAt: Date;
}

export interface Offer {
  id: string;
  title: string;
  description: string | null;
  image: string | null;
  validFrom: Date | null; // New field for scheduling
  validUntil: Date | null;
  isActive: boolean;
  createdAt: Date;
}

// New Interfaces for Admin Features
export interface Order {
  id: string;
  customerName: string;
  email: string;
  total: number;
  status: 'Pending' | 'Contacted' | 'Completed' | 'Cancelled';
  createdAt: Date;
  items: { productId: string; quantity: number }[];
}

export interface Subscriber {
  id: string;
  email: string;
  createdAt: Date;
}

export interface ActivityLog {
  id: string;
  action: string;
  details: string;
  timestamp: Date;
  user: string;
}

// Check if image paths are correct based on public folder structure
export const mockCategories: Category[] = [
  { id: '1', name: 'Phone Cases', image: 'https://loremflickr.com/600/400/phone,case', createdAt: new Date() },
  { id: '2', name: 'Charging', image: 'https://loremflickr.com/600/400/charger,plug', createdAt: new Date() },
  { id: '3', name: 'Audio', image: 'https://loremflickr.com/600/400/headphones', createdAt: new Date() },
  { id: '4', name: 'Protection', image: 'https://loremflickr.com/600/400/screen,glass', createdAt: new Date() },
];

export const mockProducts: Product[] = [
  {
    id: '101',
    productNumber: 'CASE-IP15-001',
    name: 'Premium iPhone 15 Case',
    description: 'Durable and stylish protective case for iPhone 15. Shock absorbent materials.',
    price: 4500,
    stock: 50,
    image: 'https://loremflickr.com/800/800/iphone,case',
    category: 'Phone Cases',
    categoryId: '1',
    isFeatured: true,
    isVisible: true,
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15')
  },
  {
    id: '102',
    productNumber: 'CHRG-20W-002',
    name: 'Fast Charger 20W',
    description: 'Compact 20W USB-C power adapter for fast charging your devices.',
    price: 3500,
    stock: 100,
    image: 'https://loremflickr.com/800/800/charger,adapter',
    category: 'Charging',
    categoryId: '2',
    isFeatured: true,
    isVisible: true,
    createdAt: new Date('2024-02-01'),
    updatedAt: new Date('2024-02-01')
  },
  {
    id: '103',
    productNumber: 'CABL-USBC-003',
    name: 'Durable USB-C Cable',
    description: 'Braided 1M USB-C to USB-C cable. Supports fast data transfer.',
    price: 1500,
    stock: 200,
    image: 'https://loremflickr.com/800/800/usb,cable',
    category: 'Charging',
    categoryId: '2',
    isFeatured: false,
    isVisible: true,
    createdAt: new Date('2024-02-10'),
    updatedAt: new Date('2024-02-10')
  },
  {
    id: '104',
    productNumber: 'PROT-GLSS-004',
    name: 'Tempered Glass Protector',
    description: '9H Hardness tempered glass screen protector for ultimate scratch resistance.',
    price: 1200,
    stock: 3, // Low stock for testing
    image: 'https://loremflickr.com/800/800/mobile,glass',
    category: 'Protection',
    categoryId: '4',
    isFeatured: false,
    isVisible: true,
    createdAt: new Date('2024-02-12'),
    updatedAt: new Date('2024-02-12')
  },
  {
    id: '105',
    productNumber: 'PWR-10K-005',
    name: 'Power Bank 10000mAh',
    description: 'Slim and portable 10000mAh power bank with dual USB output.',
    price: 6500,
    stock: 0, // Out of stock for testing
    image: 'https://loremflickr.com/800/800/powerbank',
    category: 'Charging',
    categoryId: '2',
    isFeatured: true,
    isVisible: true,
    createdAt: new Date('2024-02-14'),
    updatedAt: new Date('2024-02-14')
  }
];

export const mockOffers: Offer[] = [
  {
    id: '1',
    title: 'Accessories Mega Sale',
    description: 'Get up to 50% off on selected phone cases and protectors.',
    image: 'https://loremflickr.com/1200/600/tech,sale',
    validFrom: new Date('2026-01-01'),
    validUntil: new Date('2027-06-30'),
    isActive: true,
    createdAt: new Date()
  },
  {
    id: '2',
    title: 'New Gadget Arrivals',
    description: 'Check out the latest tech gadgets and accessories.',
    image: 'https://loremflickr.com/1200/600/gadget,tech',
    validFrom: new Date('2026-02-01'),
    validUntil: new Date('2027-03-01'),
    isActive: true,
    createdAt: new Date()
  }
];

// --- New Mock Data for Admin Features ---

export const mockOrders: Order[] = [
  {
    id: 'ORD-001',
    customerName: 'John Doe',
    email: 'john@example.com',
    total: 6000,
    status: 'Pending',
    createdAt: new Date('2024-02-20T10:00:00'),
    items: [{ productId: '101', quantity: 1 }, { productId: '103', quantity: 1 }]
  },
  {
    id: 'ORD-002',
    customerName: 'Jane Smith',
    email: 'jane@example.com',
    total: 3500,
    status: 'Completed',
    createdAt: new Date('2024-02-19T14:30:00'),
    items: [{ productId: '102', quantity: 1 }]
  },
  {
    id: 'ORD-003',
    customerName: 'Alice Johnson',
    email: 'alice@example.com',
    total: 1200,
    status: 'Contacted',
    createdAt: new Date('2024-02-18T09:15:00'),
    items: [{ productId: '104', quantity: 1 }]
  },
  {
    id: 'ORD-004',
    customerName: 'Bob Brown',
    email: 'bob@example.com',
    total: 4500,
    status: 'Cancelled',
    createdAt: new Date('2024-02-17T16:45:00'),
    items: [{ productId: '101', quantity: 1 }]
  },
  {
    id: 'ORD-005',
    customerName: 'Charlie Davis',
    email: 'charlie@example.com',
    total: 8000,
    status: 'Pending',
    createdAt: new Date('2024-02-21T11:20:00'),
    items: [{ productId: '105', quantity: 1 }, { productId: '103', quantity: 1 }]
  }
];

export const mockSubscribers: Subscriber[] = [
  { id: 'SUB-1', email: 'fan@example.com', createdAt: new Date('2024-01-10') },
  { id: 'SUB-2', email: 'update@example.com', createdAt: new Date('2024-01-25') },
  { id: 'SUB-3', email: 'promo@example.com', createdAt: new Date('2024-02-15') },
];

export const mockActivityLogs: ActivityLog[] = [
  { id: 'LOG-1', action: 'Product Created', details: 'Added "Power Bank 10000mAh"', timestamp: new Date('2024-02-14T10:00:00'), user: 'Admin' },
  { id: 'LOG-2', action: 'Stock Updated', details: 'Updated stock for "Fast Charger 20W" to 100', timestamp: new Date('2024-02-15T15:30:00'), user: 'Admin' },
  { id: 'LOG-3', action: 'Offer Created', details: 'Added "New Gadget Arrivals"', timestamp: new Date('2024-02-01T09:00:00'), user: 'Admin' },
];
