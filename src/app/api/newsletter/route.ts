import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const formData = await request.formData();
        const email = formData.get('email') as string;

        if (!email) {
            return NextResponse.json({ error: 'Email is required' }, { status: 400 });
        }

        // Mock DB: Log subscriber
        console.log("Mock DB: New Subscriber:", email);

        // Redirect back to home with success query param (simplified for demo)
        return NextResponse.redirect(new URL('/?newsletter=success', request.url));
    } catch (error) {
        return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
    }
}
