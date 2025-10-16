import { NextResponse } from 'next/server';

export async function POST() {
  // Fake payment processing delay
  await new Promise((r) => setTimeout(r, 600));
  const token = Buffer.from(`unlock-${Date.now()}`).toString('base64');
  return NextResponse.json({ success: true, token });
}


