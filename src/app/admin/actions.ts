'use server';

import { login } from '@/lib/auth';
import { redirect } from 'next/navigation';
import nodemailer from 'nodemailer';
import { revalidatePath } from 'next/cache';
import { mockOrders, Order } from '@/data/mockData';

// Email Transporter (Reuse this config)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'mdealzlk@gmail.com',
    pass: process.env.GMAIL_APP_PASSWORD
  }
});

export async function adminLogin(prevState: any, formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  if (!email || !password) {
    return { message: 'Please enter all fields.' };
  }

  try {
    console.log(`Mock DB: Attempting login for: ${email}`);

    // Allow any login in mock mode
    console.log('Mock DB: Password valid. Creating session...');
    await login(email);
    console.log('Session created.');
  } catch (error) {
    console.error("Login Error Catch:", error);
    if (error instanceof Error) {
      return { message: `Error: ${error.message}` };
    }
    return { message: 'Something went wrong.' };
  }

  // Must be outside try/catch to avoid catching the redirect error
  console.log('Redirecting to /admin...');
  redirect('/admin');
}

export async function forgotPassword(prevState: any, formData: FormData) {
  const email = formData.get('email') as string;

  try {
    // Mock Implementation
    console.log(`Mock DB: Forgot password request for ${email}`);

    // Send Email
    if (process.env.GMAIL_APP_PASSWORD) {
      const resetLink = `http://localhost:3000/admin/reset-password?token=mock-token`;

      await transporter.sendMail({
        from: '"Mdealz Security" <mdealzlk@gmail.com>',
        to: email,
        subject: 'Admin Password Reset',
        html: `
            <p>You requested a password reset for the Mdealz Admin Panel.</p>
            <p>Click the link below to reset it (MOCK MODE):</p>
            <a href="${resetLink}">${resetLink}</a>
            <p>This link expires in 1 hour.</p>
          `
      });
    }

    return { success: true, message: 'If an account exists, a reset link has been sent.' };
  } catch (error) {
    console.error(error);
    return { message: 'Failed to process request.' };
  }
}

export async function resetPassword(prevState: any, formData: FormData) {
  return { success: true, message: 'Password reset successfully (MOCK).' };
}

// --- Product Actions ---

export async function createProduct(prevState: any, formData: FormData) {
  const isVisible = formData.get('isVisible') === 'on';
  console.log("Mock DB: Creating Product...", { ...Object.fromEntries(formData), isVisible });
  redirect('/admin');
}

export async function updateProduct(id: string, prevState: any, formData: FormData) {
  const isVisible = formData.get('isVisible') === 'on';
  console.log(`Mock DB: Updating Product ${id}...`, { ...Object.fromEntries(formData), isVisible });
  redirect('/admin');
}

export async function deleteProduct(id: string) {
  console.log(`Mock DB: Deleting Product ${id}...`);
  redirect('/admin');
}

// --- Category Actions ---

export async function createCategory(prevState: any, formData: FormData): Promise<{ message?: string } | undefined> {
  console.log("Mock DB: Creating Category...", Object.fromEntries(formData));
  redirect('/admin/categories');
}

export async function deleteCategory(id: string) {
  console.log(`Mock DB: Deleting Category ${id}...`);
  redirect('/admin/categories');
}

export async function updateOrderStatus(orderId: string, newStatus: Order['status']) {
  console.log(`Mock DB: Updating Order ${orderId} status to ${newStatus}`);

  const order = mockOrders.find(o => o.id === orderId);
  if (order) {
    order.status = newStatus;
  }

  revalidatePath('/admin/orders');
  revalidatePath('/admin');
}

// --- Offer Actions ---

export async function createOffer(prevState: any, formData: FormData) {
  const isActive = formData.get('isActive') === 'on';
  console.log("Mock DB: Creating Offer...", { ...Object.fromEntries(formData), isActive });
  redirect('/admin/offers');
}

export async function updateOffer(id: string, prevState: any, formData: FormData) {
  const isActive = formData.get('isActive') === 'on';
  console.log(`Mock DB: Updating Offer ${id}...`, { ...Object.fromEntries(formData), isActive });
  redirect('/admin/offers');
}
