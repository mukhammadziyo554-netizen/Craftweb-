import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import Order from '@/models/Order';

export async function POST(req: NextRequest) {
  await connectToDatabase();
  const data = await req.json();
  const order = await Order.create(data);
  return NextResponse.json(order);
}

export async function GET() {
  await connectToDatabase();
  const orders = await Order.find().sort({ createdAt: -1 });
  return NextResponse.json(orders);
}
