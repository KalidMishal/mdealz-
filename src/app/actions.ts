'use server';
import nodemailer from 'nodemailer';
import { mockProducts, mockOffers } from '@/data/mockData';
import { saveOrder, Order } from '@/data/orders';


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
  isVisible: boolean; // Added
  createdAt: Date;
  updatedAt: Date;
}

export interface Offer {
  id: string;
  title: string;
  description: string | null;
  image: string | null;
  validFrom: Date | null; // Added
  validUntil: Date | null;
  isActive: boolean;
  createdAt: Date;
}

// Email Transporter Config (Env vars would be better in production)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'mdealzlk@gmail.com', // Sender
    pass: process.env.GMAIL_APP_PASSWORD // App Password
  }
});

export async function submitOrder(formData: FormData) {
  const productId = formData.get('productId') as string;
  const productName = formData.get('productName') as string;
  const productNumber = formData.get('productNumber') as string;
  const quantity = formData.get('quantity') as string || '1'; // Default to 1 if missing
  const price = formData.get('price') as string || '0';
  const total = formData.get('total') as string || '0';
  const name = formData.get('name') as string;
  const address = formData.get('address') as string;
  const phone = formData.get('phone') as string;
  const postalCode = formData.get('postalCode') as string;
  const email = formData.get('email') as string;
  const message = formData.get('message') as string;

  if (!productId || !name || !address || !phone || !postalCode) {
    return { success: false, message: "Missing required fields" };
  }

  try {
    // 1. Save to Mock DB (File)
    const newOrder: Order = {
      id: crypto.randomUUID(),
      customerName: name,
      email: email,
      phone: phone,
      address: address,
      total: parseFloat(total),
      status: 'Pending',
      createdAt: new Date().toISOString(),
      items: [{
        productId: productId,
        name: productName,
        quantity: parseInt(quantity),
        price: parseFloat(price)
      }]
    };

    await saveOrder(newOrder);

    console.log("Mock DB: Order Persisted:", newOrder);

    // 2. Send Emails
    if (process.env.GMAIL_APP_PASSWORD) {
      const orderDate = new Date().toLocaleString('en-US', { timeZone: 'Asia/Colombo' });

      // Admin Notif
      await transporter.sendMail({
        from: '"Mdealz Order System" <mdealzlk@gmail.com>',
        to: 'mdealzlk@gmail.com', // Admin
        replyTo: email || undefined,
        subject: `[Order] ${productName} (Qty: ${quantity}) - LKR ${total}`,
        text: `
          New Order Received!
          -------------------
          Product Name:   ${productName}
          Product Number: ${productNumber}
          Quantity:       ${quantity}
          Unit Price:     LKR ${price}
          Total Price:    LKR ${total}
          Order Time:     ${orderDate}

          Customer Details:
          -----------------
          Name:        ${name}
          Phone:       ${phone}
          Address:     ${address}
          Postal Code: ${postalCode}
          Email:       ${email || 'Not Provided'}
          
          Customer Message:
          ${message || 'None'}
          
          Please contact the customer to confirm delivery.
        `
      });

      // Auto-reply to Customer (if email provided)
      if (email) {
        await transporter.sendMail({
          from: '"Mdealz Orders" <mdealzlk@gmail.com>',
          to: email,
          subject: `Order Received: ${productName}`,
          text: `
            Hi ${name},

            Your request for "${productName}" has been received.
            
            We will review your details and contact you shortly via phone (${phone}) to confirm the order and delivery arrangements.
            
            Order Summary:
            - Product: ${productName}
            - Quantity: ${quantity}
            - Reference: ${productNumber}
            - Date: ${orderDate}

            Thank you for shopping with Mdealz!

            Hotline: 076 542 9010
          `
        });
      }
    }

    return { success: true };
  } catch (error) {
    console.error("Order submission error:", error);
    return { success: false, message: "Failed to place order." };
  }
}

export async function submitCartOrder(formData: FormData) {
  const name = formData.get('name') as string;
  const address = formData.get('address') as string;
  const phone = formData.get('phone') as string;
  const postalCode = formData.get('postalCode') as string;
  const email = formData.get('email') as string;
  const message = formData.get('message') as string;

  const orderDetails = formData.get('orderDetails') as string;
  const total = formData.get('total') as string;
  const itemCount = formData.get('itemCount') as string;

  if (!name || !address || !phone || !postalCode) {
    return { success: false, message: "Missing required fields" };
  }

  try {
    const fullMessage = `
BULK ORDER (${itemCount} items)
Total Value: LKR ${total}

Items:
${orderDetails}

Customer Note:
${message || 'None'}
    `.trim();

    // 1. Save to Mock DB (File)
    // Parse order details string to items (simplified for now as the string format might vary)
    // For the report, we might want to try to parse it better, but for now let's store it as a single "bulk" item or try to parse if structure allows.
    // The current orderDetails string format isn't strictly defined here, usually it's a text summary.
    // Let's create a special "Bulk Item" entry.

    const newOrder: Order = {
      id: crypto.randomUUID(),
      customerName: name,
      email: email,
      phone: phone,
      address: address,
      total: parseFloat(total),
      status: 'Pending',
      createdAt: new Date().toISOString(),
      items: [{
        productId: 'bulk-order',
        name: `Bulk Order (${itemCount} items) - See details`,
        quantity: 1,
        price: parseFloat(total)
      }]
    };

    await saveOrder(newOrder);

    console.log("Mock DB: Bulk Order Persisted:", newOrder);

    // 2. Send Emails
    if (process.env.GMAIL_APP_PASSWORD) {
      const orderDate = new Date().toLocaleString('en-US', { timeZone: 'Asia/Colombo' });

      // Admin Notif
      await transporter.sendMail({
        from: '"Mdealz Order System" <mdealzlk@gmail.com>',
        to: 'mdealzlk@gmail.com',
        replyTo: email || undefined,
        subject: `[Bulk Order] ${name} - LKR ${total}`,
        text: `
          New Bulk Order Received!
          ----------------------
          Items: ${itemCount}
          Total: LKR ${total}
          Order Time: ${orderDate}

          Customer Details:
          -----------------
          Name:        ${name}
          Phone:       ${phone}
          Address:     ${address}
          Postal Code: ${postalCode}
          Email:       ${email || 'Not Provided'}
          
          Order Details:
          --------------
          ${orderDetails}
          
          Customer Message:
          ${message || 'None'}
        `
      });

      // Customer Auto-reply
      if (email) {
        await transporter.sendMail({
          from: '"Mdealz Orders" <mdealzlk@gmail.com>',
          to: email,
          subject: `Order Received: Bulk Order (${itemCount} items)`,
          text: `
            Hi ${name},

            We have received your bulk order request.
            
            We will review your order and contact you shortly via phone (${phone}) to confirm the items and delivery.
            
            Order Summary:
            - Type: Bulk Order (${itemCount} items)
            - Total Value: LKR ${total}
            - Date: ${orderDate}

            Thank you for shopping with Mdealz!

            Hotline: 076 542 9010
          `
        });
      }
    }

    return { success: true };
  } catch (error) {
    console.error("Cart Order submission error:", error);
    return { success: false, message: "Failed to place order." };
  }
}

export async function submitInquiry(formData: FormData) {
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const phone = formData.get('phone') as string;
  const subject = formData.get('subject') as string;
  const message = formData.get('message') as string;

  if (!name || !email || !phone || !subject || !message) {
    return { success: false, message: "All fields are required." };
  }

  try {
    if (process.env.GMAIL_APP_PASSWORD) {
      // 1. Send to Admin
      await transporter.sendMail({
        from: '"Mdealz Website" <mdealzlk@gmail.com>',
        to: 'mdealzlk@gmail.com',
        replyTo: email,
        subject: `New Inquiry: ${subject}`,
        text: `
          New Web Inquiry
          ----------------
          Name: ${name}
          Email: ${email}
          Phone: ${phone}
          Subject: ${subject}
          
          Message:
          ${message}
        `
      });

      // 2. Auto-reply to Customer
      await transporter.sendMail({
        from: '"Mdealz Interaction" <mdealzlk@gmail.com>',
        to: email,
        subject: `We received your inquiry – Mdealz`,
        text: `
          Hi ${name},

          Thank you for contacting Mdealz. Your message has been received and our team will contact you soon via phone.

          Best Regards,
          Mdealz Team
          Hotline: 076 542 9010
        `
      });
    }

    return { success: true };
  } catch (error) {
    console.error("Inquiry submission error:", error);
    return { success: false, message: "Failed to send message." };
  }
}



export async function getProducts(
  query?: string,
  minPrice?: number,
  maxPrice?: number,
  category?: string
): Promise<Product[]> {
  try {
    let products = [...mockProducts];

    // Filter by query (name or description)
    if (query) {
      const lowerQuery = query.toLowerCase();
      products = products.filter(p =>
        p.name.toLowerCase().includes(lowerQuery) ||
        p.description.toLowerCase().includes(lowerQuery)
      );
    }

    // Filter by price range
    if (minPrice !== undefined) {
      products = products.filter(p => p.price >= minPrice);
    }
    if (maxPrice !== undefined) {
      products = products.filter(p => p.price <= maxPrice);
    }

    // Filter by category
    if (category && category !== 'All') {
      products = products.filter(p => p.category === category);
    }

    // Filter by Visibility (Public View)
    products = products.filter(p => p.isVisible !== false);

    // Sort by createdAt desc (mock date)
    products.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

    return products;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

export async function getOffers(): Promise<Offer[]> {
  try {
    const now = new Date();
    return mockOffers.filter((o: Offer) => {
      // Check Active Status
      if (!o.isActive) return false;

      // Check Date Range
      if (o.validFrom && now < o.validFrom) return false;
      if (o.validUntil && now > o.validUntil) return false;

      return true;
    });
  } catch (error) {
    return [];
  }
}
